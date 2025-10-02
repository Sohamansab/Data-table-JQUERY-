$(document).ready(function () {

  // search data 
  $("#myInput").on("keyup", function () {
    var value = $(this).val().toLowerCase();
    $("#myTable tr").filter(function () {
      $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1)
    });
  });

  page = $("#entriesSelector").val();
  // pagination 
  $("#myTable .row").slice(page).hide();
  $('#pagination').pagination({
    items: 25,
    onPageClick: function (pageNumber) {
      let itemsPerPage = parseInt($("#entriesSelector").val());

      $("#myTable .row").hide()
        .slice(itemsPerPage * (pageNumber - 1), itemsPerPage * pageNumber)
        .show();
    }
  });

  //page entry 

  function showEntries(num) {
    $("#myTable .row").hide();
    $("#myTable .row").slice(0, num).show();
  }


  showEntries(page);

  $('#entriesSelector').on('change', function () {
    let selectedNum = parseInt($(this).val());
    showEntries(selectedNum);
  });


  //ascending data

  let asc = true;
  $('th').click(function () {
    let index = $(this).index();
    let rows = $('#myTable tr').toArray();

    rows.sort((a, b) => {
      let A = $(a).children().eq(index).text().toLowerCase();
      let B = $(b).children().eq(index).text().toLowerCase();
      return asc ? A.localeCompare(B) : B.localeCompare(A);
    });

    asc = !asc;
    $('#myTable').append(rows);
  });


});
