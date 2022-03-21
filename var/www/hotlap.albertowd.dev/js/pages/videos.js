/**
 * Load the results.
 */
$(document).ready(function () {
  
  $.getJSON('/results/editions.json', function (dbEditions) {
    $.getJSON('/results/results.json', function (dbEntries) {
      const editions = dbEditions.sort((a, b) => {
        return a.edition - b.edition;
      });
      const videoEntries = dbEntries.filter((entry) => entry.video).reverse();
      const videos = $('#videos').empty();
      
      for (const entry of videoEntries) {
        const edition = editions.find(function (edition) { return entry.edition == edition.edition; });
        const row = $('<div>').addClass('green container mt-5 text-center');
        
        row.append($('<h2>').html(entry.name));
        row.append($('<h2>').html(`<small>${entry.brand || ''} ${entry.car || ''} ${entry.year || ''}</small>`));
        row.append($('<h3>').html(`${entry.edition}ª Edição - ${entry.time}`));

        let weather = `<i class="${edition.clouds ? '' : 'grey '} fa-solid fa-cloud"></i>`;
        weather += ` <i class="fa-solid fa-${edition.light ? 'sun' : 'moon'}"></i>`;
        weather += ` <i class="${edition.rain ? '' : 'grey '} fa-solid fa-tint"></i>`;
        weather += ` <i class="${edition.snow ? '' : 'grey '} fa-solid fa-snowflake"></i>`;
        weather += edition.bugs ? '<i class="fa-solid fa-bug"></i>' : '';
        row.append($(`<h4 clss="orange">${weather}\t(${edition['tempMin']} - ${edition['tempMax']}Cº)</h4>`));

        if (0 < entry.video.indexOf('youtube')) {
          const wrapper = $('<div>').addClass('yt-video');
          const video = $('<iframe>').attr('frameborder', '0').attr('title', 'Vídeo do hotlap.').attr('height', '480').attr('type', 'text').attr('width', '853');
          const url = `https://www.youtube.com/embed/${entry.video.substring(entry.video.indexOf('v=') + 2)}`;
          video.attr('src', `${url}?autoplay=0&origin=https://hotlap.albertowd.dev/`);
          row.append(wrapper.append(video));
        }

        videos.append(row);
      }
    });
  });
});
