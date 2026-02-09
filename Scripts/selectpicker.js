$(document).ready(function () {
    $('.selectpicker').selectpicker({
        liveSearch: true,
        showSubtext: true
    });

    $('#MultiSelect').multiselect({
        nonSelectedText: 'Select Framework',
        enableFiltering: true,
        enableCaseInsensitiveFiltering: true,
        buttonWidth: '400px'
        //includeSelectAllOption: true,
        //enableCaseInsensitiveFiltering: true,
        //enableFiltering: true,
        //maxHeight: 600
    });
});