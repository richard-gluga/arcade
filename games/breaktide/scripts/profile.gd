extends RefCounted
## Version 1 is shared by existing installs. Never overwrite a future save
## or replace a usable backup with a partially written document.
var read_only = false
var message = ""

static func read(path):
	if not FileAccess.file_exists(path): return {}
	var parser = JSON.new()
	if parser.parse(FileAccess.get_file_as_string(path))!=OK: return {}
	var doc = parser.data
	if not doc is Dictionary: return {}
	if typeof(doc.get("version")) not in [TYPE_INT,TYPE_FLOAT]: return {}
	return doc

static func count(doc,key,fallback=0):
	var value = doc.get(key,fallback)
	return maxi(0,int(value)) if typeof(value) in [TYPE_INT,TYPE_FLOAT] and is_finite(value) else fallback

func restore(path):
	var data = read(path)
	var exists = FileAccess.file_exists(path)
	if not data:
		data = read(path+".tmp")
		if not data and exists: data = read(path+".bak")
		if data:
			message = "Recovered a saved profile"
		elif exists:
			read_only = true
			message = "Save damaged    /    Progress will stay in memory"
			return {}
	if data and data.version!=1:
		read_only = true
		message = "Different save version    /    Saving disabled"
		return {}
	return data

func store(path,text):
	if read_only: return false
	var current = read(path)
	if current and current.version!=1: return false
	var file = FileAccess.open(path+".tmp",FileAccess.WRITE)
	if not file: return false
	file.store_string(text)
	file.flush()
	var ok = file.get_error()==OK
	file.close()
	if not ok or FileAccess.get_file_as_string(path+".tmp")!=text: return false
	if current and DirAccess.copy_absolute(path,path+".bak.new")==OK:
		DirAccess.rename_absolute(path+".bak.new",path+".bak")
	return DirAccess.rename_absolute(path+".tmp",path)==OK
