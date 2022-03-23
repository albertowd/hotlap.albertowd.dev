/**
 * Fallback function to load the default edition image
 * in case of a missing image.
 */
function fallbackEditionImage() {
  this.removeEventListener('error', fallbackEditionImage);
  this.src="../img/editions/edition.webp";
}

/**
 * Load the results.
 */
$(document).ready(function () {
  $.getJSON('/results/results.json', function (results) {
    const entries = results;

    $.getJSON('/results/editions.json', function (dbEditions) {
      const editions = dbEditions.sort((a, b) => {
        return b.edition - a.edition;
      });

      const edDiv = $('#editions').empty();

      for (const edition of editions) {
        const insc = entries.reduce((total, entry) => total += (entry.edition == edition.edition ? 1 : 0), 0);

        const imgDiv = $('<div>').addClass('col-12 col-md-6 mt-5');
        const img = $('<img>').addClass('track w-100').attr('alt', 'Foto da edição');
        img.get(0).addEventListener('error', fallbackEditionImage);
        img.attr('src', `../img/editions/${edition.edition.toString().padStart(2, '0')}.webp`);
        imgDiv.append(img);

        const specDiv = $('<div>').addClass('col-12 col-md-6 mt-5 text-left');
        const title = $('<h3>').addClass('green').text(`${edition.edition}º Edição ${toDate(edition.date)}`);
        const row = $('<div>').addClass('orange row text-center');
        row.append($(`<div class="col"><i class="${edition.clouds ? '' : 'grey'} fa-solid fa-cloud"></i></div>`));
        row.append($(`<div class="col"><i class="fa-solid fa-${edition.light ? 'sun' : 'moon'}"></i></div>`));
        row.append($(`<div class="col"><i class="${edition.rain ? '' : 'grey '} fa-solid fa-tint"></i></div>`));
        row.append($(`<div class="col"><i class="${edition.snow ? '' : 'grey'} fa-solid fa-snowflake"></i></div>`));
        row.append($(`<div class="col">${edition.bugs ? '<i class="fa-solid fa-bug"></i>' : ''}</div>`));
        specDiv.append(title);
        specDiv.append($('<h4>').text(`Inscrições: ${insc}`));
        specDiv.append($('<h4>').text(`Temperatura: ${edition['tempMin']} - ${edition['tempMax']}Cº`));
        specDiv.append(row);

        edDiv.append($('<div>').addClass('row').append(imgDiv).append(specDiv));
      }
    });
  });
});
