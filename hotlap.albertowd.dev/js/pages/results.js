const resultMap = {
  1: ['Hotlap Velopark - 1ª Edição.pdf', 'Hotlap Velopark - 1ª Edição - Parte 1.jpg', 'Hotlap Velopark - 1ª Edição - Parte 2.jpg'],
  2: ['Hotlap Velopark - 2ª Edição.jpg'],
  3: ['Hotlap Velopark - 3ª Edição.pdf', 'Hotlap Velopark - 3ª Edição - Parte 1.jpeg', 'Hotlap Velopark - 3ª Edição - Parte 2.jpeg'],
  4: ['Hotlap Velopark - 4ª Edição.pdf'],
  5: ['Hotlap Velopark - 5ª Edição.pdf'],
  6: ['Hotlap Velopark - 6ª Edição.pdf', 'Hotlap Velopark - 6ª Edição - Volta a Volta.pdf'],
  7: ['Hotlap Velopark - 7ª Edição.pdf', 'Hotlap Velopark - 7ª Edição - Volta a Volta.pdf'],
  8: ['Hotlap Velopark - 8ª Edição.pdf', 'Hotlap Velopark - 8ª Edição - Volta a Volta.pdf'],
  9: ['Hotlap Velopark - 9ª Edição.pdf', 'Hotlap Velopark - 9ª Edição - Volta a Volta.pdf'],
  10: ['Hotlap Velopark - 10ª Edição.pdf', 'Hotlap Velopark - 10ª Edição - Volta a Volta.pdf'],
  11: ['Hotlap Velopark - 11ª Edição.pdf', 'Hotlap Velopark - 11ª Edição - Volta a Volta.pdf'],
  12: ['Hotlap Velopark - 12ª Edição.pdf', 'Hotlap Velopark - 12ª Edição - Volta a Volta.pdf'],
  13: ['Hotlap Velopark - 13ª Edição.jpg'],
  14: ['Hotlap Velopark - 14ª Edição.pdf', 'Hotlap Velopark - 14ª Edição - Volta a Volta.pdf'],
};

/**
 * Load the results.
 */
$(document).ready(function () {
  $.getJSON('/results/editions.json', function (dbEditions) {
    const editions = dbEditions.sort((a, b) => {
      return b.edition - a.edition;
    });

    const resDiv = $('#results').empty();
    for (const edition of editions) {
      resDiv.append($('<h3>').addClass('green my-4').html(`${toDate(edition.date)} - ${edition.edition}ª Edição`));
      if (resultMap[edition.edition]) {
        for (const file of resultMap[edition.edition]) {
          const icon = 0 < file.indexOf('.pdf') ? '../img/ext/pdf.webp' : '../img/ext/webp.webp';
          resDiv.append($(`<a class="result" href="../results/${file} title="${file}>
            <img alt="File download" class="mx-2" height="24px" src=${icon} width="24px"></img> ${file}</br>`));
        }
      }
    }
  });
});
