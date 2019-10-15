const resultMap = {
    1: ['Hotlap Velopark - 1ª Edição.pdf', 'Hotlap Velopark - 1ª Edição - Parte 1.jpg', 'Hotlap Velopark - 1ª Edição - Parte 2.jpg'],
    2: ['Hotlap Velopark - 2ª Edição.jpg'],
    3: ['Hotlap Velopark - 3ª Edição.pdf', 'Hotlap Velopark - 3ª Edição - Parte 1.jpeg', 'Hotlap Velopark - 3ª Edição - Parte 2.jpeg'],
    4: ['Hotlap Velopark - 4ª Edição.pdf'],
    5: ['Hotlap Velopark - 5ª Edição.pdf'],
    6: ['Hotlap Velopark - 6ª Edição.pdf', 'Hotlap Velopark - 6ª Edição - Volta a Volta.pdf'],
    7: ['Hotlap Velopark - 7ª Edição.pdf', 'Hotlap Velopark - 7ª Edição - Volta a Volta.pdf'],
    8: ['Hotlap Velopark - 8ª Edição.pdf', 'Hotlap Velopark - 8ª Edição - Volta a Volta.pdf'],
};

/**
 * Load the results.
 */
$(document).ready(function () {
    $.getJSON(getUrl() + '/edition', function (data) {
        const editions = data._items.sort((a, b) => {
            return b.edition - a.edition;
        });

        const resDiv = $('#results').empty();
        for(const edition of editions) {
            console.log(edition);
            const files = resultMap[edition.edition];

            const edDiv = $('<div>').addClass('row');
            edDiv.append($('<h4>').addClass(' col-12 col-md-6 mt-5 green').html(edition.edition + 'º Edição</br>' + edition.date));

            const filesDiv = $('<div>').addClass('col-12 col-md-6 mt-5');
            for(const file of files) {
                const icon = 0 < file.indexOf('.pdf') ? '../img/ext/pdf.png' : '../img/ext/jpg.png';
                filesDiv.append($('<a>').attr('href', '../results/' + file).attr('title', file).append($('<img>').addClass('m-5').attr('src', icon)));
            }

            resDiv.append(edDiv.append(filesDiv));
        }
    });
});