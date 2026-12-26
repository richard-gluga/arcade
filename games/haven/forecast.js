import { timeLabel, weatherNames } from './climate.js';
import { icon } from './icons.js';
export function symbol(w) {
  return [w.night > 0.52 ? 'moon' : 'sun', 'rain', 'storm', 'mist', 'snow', 'wind', 'snow', 'rainbow'][
    w.kind
  ];
}
export function forecastCard(w) {
  const next = w.auto
    ? 'Next · ' + weatherNames[w.next] + ' in about ' + Math.ceil(w.remaining / 5) * 5 + 's'
    : 'Fixed weather';
  const pal = w.night > 0.54 ? 'night' : w.gold > 0.32 ? 'gold' : w.cloud > 0.54 ? 'cloudy' : '';
  return (
    '<div class="forecast ' +
    pal +
    '"><div>' +
    icon(symbol(w), 30) +
    '<strong>' +
    w.clock +
    ' · ' +
    w.name +
    '</strong></div>' +
    '<div>' +
    w.period +
    '<b>·</b>' +
    next +
    '</div>' +
    '<div class="forecast-times"><span>Sunrise ' +
    timeLabel(w.rise) +
    '</span><span>Sunset ' +
    timeLabel(w.set) +
    '</span></div></div>'
  );
}
