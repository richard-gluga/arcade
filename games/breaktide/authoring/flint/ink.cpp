// Orthographic cel pass for Blender's evaluated triangles. Each output pixel
// combines a small grid of samples, with depth-tested lines at occlusions.
#include <cmath>
#include <cstdint>
#include <algorithm>
#include <vector>
using namespace std;
struct Vertex { float x,y,z,nx,ny,nz; };
struct Sample {float depth; uint32_t color; int part;};
static vector<Sample> image;
static int w,h,ss;
static float scale,ox,oy;
extern "C" void begin(int width,int height,int aa,float factor,float x,float y){
    w=width*aa; h=height*aa; ss=aa; scale=factor*aa;ox=x*aa;oy=y*aa;
    image.assign(w*h,{10000,0,0});
}
static uint32_t mixRGB(uint32_t a,uint32_t b,float t) {
    auto ch=[&](int bit){ return (uint32_t)(((a>>bit)&255)*(1-t)+((b>>bit)&255)*t)<<bit;};
    return ch(16)|ch(8)|ch(0);
}
static int channel(float x){return max(0,min(255,int(x)));}
static uint32_t shade(uint32_t rgb,float nx,float ny,float nz){
    const float factor=(ny>0?-1:1)/sqrtf(.0001f+nx*nx+ny*ny+nz*nz);
    nx*=factor;ny*=factor;nz*=factor;
    float key=nx*.37f-ny*.37f+nz*.85f;
    float edge=-nx*.70f+ny*.05f+nz*.70f;
    int r=rgb>>16,g=(rgb>>8)&255,b=rgb&255;
    if (r+g+b<125) return rgb;
    if (key<.22f) {
        bool deep=key<-.36;
        return channel(r*(deep?.47:.72)+6)<<16 | channel(g*(deep?.36:.60)+3)<<8 | channel(b*(deep?.60:.8)+23);
    }
    if(edge>.62f && ny>-.44f) return mixRGB(rgb,0xffd771,.76f);
    if(key>.86f && ny>-.54) return mixRGB(rgb,0xffeed2,.56f);
    if(key>.68f) return mixRGB(rgb,0xffe2a4,.18f);
    return rgb;
}
extern "C" void draw(int part,int nv,Vertex *v,int count,int *faces,int *mi,uint32_t *colors){
    for(int i=0;i<nv;i++){
        v[i].x=ox+v[i].x*scale;
        v[i].z=oy-v[i].z*scale;
    }
    for(int i=0;i<count;i++){
        Vertex a=v[faces[i*3]],b=v[faces[i*3+1]],c=v[faces[i*3+2]];
        const float bx=b.x-a.x,by=b.z-a.z,cx=c.x-a.x,cy=c.z-a.z;
        const float det=bx*cy-cx*by;
        if(abs(det)<1e-5)continue;
        int x0=max(0,int(min(a.x,min(b.x,c.x)))),x1=min(w-1,int(max(a.x,max(b.x,c.x))));
        int y0=max(0,int(min(a.z,min(b.z,c.z)))),y1=min(h-1,int(max(a.z,max(b.z,c.z))));
        for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){
            float px=x+.5f-a.x,py=y+.5f-a.z;
            float q=(px*cy-py*cx)/det,r=(bx*py-by*px)/det,t=1-q-r;
            if(q<0||r<0||t<0)continue;
            auto &p=image[y*w+x];
            float d=a.y*t+b.y*q+c.y*r;
            if(d>=p.depth) continue;
            float nx=a.nx*t+b.nx*q+c.nx*r,ny=a.ny*t+b.ny*q+c.ny*r,nz=a.nz*t+b.nz*q+c.nz*r;
            p={d,shade(colors[mi[i]],nx,ny,nz),part};
        }
    }
}
extern "C" void finish(unsigned char *out){
    int radius=max(1,(int)round(2.5f*scale));
    const int outer=radius*radius;
    vector<int> offsets;
    for(int y=-radius;y<=radius;y++)for(int x=-radius;x<=radius;x++)
        if(y*y+x*x<=outer)offsets.push_back(y*w+x);
    int near=max(1,(int)round(1.7f*scale));
    int around[]={near,-near,w*near,-w*near};
    for(int y=radius;y<h-radius;y++)for(int x=radius;x<w-radius;x++){
        int i=y*w+x;
        Sample &p=image[i];
        if(!p.part) continue;
        for(int step:around){
            auto &q=image[i+step];
            if(!q.part)continue;
            float gap=p.depth-q.depth;
            if(gap>13 || (gap>3&&p.part!=q.part)){
                p.color=0x1c1028;break;
            }
            if(gap>8)p.color=mixRGB(p.color,0x240d31,.35);
        }
        if(image[i-1].part&&image[i+1].part&&image[i-w].part&&image[i+w].part) continue;
        for(int step:offsets)if(!image[i+step].part)image[i+step].color=0x181126;
    }
    for(int y=0;y<h;y+=ss)for(int x=0;x<w;x+=ss){
        int r=0,g=0,b=0,n=0;
        for(int j=0;j<ss;j++)for(int i=0;i<ss;i++){
            uint32_t rgb=image[(y+j)*w+x+i].color;
            if(!rgb)continue;
            n++; r+=rgb>>16;g+=(rgb>>8)&255;b+=rgb&255;
        }
        if(n){out[0]=r/n;out[1]=g/n;out[2]=b/n;out[3]=255*n/(ss*ss);}
        out+=4;
    }
}
