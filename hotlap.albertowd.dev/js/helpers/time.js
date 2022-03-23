function milliToStr(milli, def = '-') {
  let str = def;
  if (milli) {
    let min = Math.floor(milli / 60000);
    let sec = Math.floor((milli - (min * 60000)) / 1000);
    sec = (sec < 10 ? '0' : '') + sec.toString();
    milli = (milli % 1000)
    milli = (milli < 100 ? '0' : '') + (milli < 10 ? '0' : '') + milli.toString();
    str = min + ':' + sec + '.' + milli;
  }
  return str;
}

function onlyDate(date) {
  let day = date.getDate().toString();
  let month = (date.getMonth() + 1).toString();
  return day.padStart(2, '0') + '/' + month.padStart(2, '0') + '/' + date.getFullYear();
}

function strToMilli(str, def = 9999999) {
  let milli = def;
  if (str) {
    let parse = str.match(/(\d+)\:(\d+)\.(\d+)/);
    milli = (parseInt(parse[1]) * 60000) + (parseInt(parse[2]) * 1000) + parseInt(parse[3]);
  }
  return milli;
}

function toDate(date) {
  return onlyDate(new Date(date));
}