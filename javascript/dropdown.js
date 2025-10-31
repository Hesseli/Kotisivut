// Navigointipalkin dropdown valikon koodi (jQuery)

$(document).ready(function() {
  $('.dropdown-content').hide();
 
  $(document).on('mouseup', function(event) {
    var dropdowns = $('.dropdown');
    for (var i = 0; i < dropdowns.length; i++) {
      var dropdown = dropdowns[i];
      if ($.contains(dropdown, event.target)) {
        var dropdownContent = $(dropdown).find('.dropdown-content');
        if (dropdownContent.is(':visible')) {
          dropdownContent.hide();
        } else {
          dropdownContent.show();
        }
      } else {
        var dropdownContent = $(dropdown).find('.dropdown-content');
        dropdownContent.hide();
      }
    }
  });
});