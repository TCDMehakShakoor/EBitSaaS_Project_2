$("#ADAmount3, #ADAmount4, #ADAmount5, #ADAmount6, #ADAmount7, #ADAmount8, #ADAmount9, #ADAmount1").bind("propertychange change keyup paste input", function () {
    var val1 = $("#ADAmount3").val(),
        val2 = $("#ADAmount4").val(),
        val3 = $("#ADAmount5").val(),
        val4 = $("#ADAmount6").val(),
        val5 = $("#ADAmount7").val(),
        val6 = $("#ADAmount8").val(),
        val9 = $("#ADAmount9").val(),
        val7 = $("#Salary").val(),
        val11 = $("#ADAmount1").val(),
        DD =  $("#Deductions").val();

    result = "",
    Final = "";
    if (val7.length > 0) {
        result = (parseInt(val1) + parseInt(val2) + parseInt(val3) + parseInt(val4) + parseInt(val5) + parseInt(val6) + parseInt(val9) + parseInt(val11));
    }
    
    
    $("#Allowances").val(result);
    Final = ((parseInt(result) - parseInt(DD)));

    $("#NetAmount").val(Final);
    //$("#NetAmount").val(result);

});

$("#Advance, #Loan, #DDAmount1, #DDAmount2, #DDAmount3, #DDAmount4, #DDAmount7, #DDAmount8, #DDAmount9, #DDAmount10, #DDAmount11").bind("propertychange change keyup paste input", function () {
    var val1 = $("#Advance").val(),
        val2 = $("#Loan").val(),
        val3 = $("#DDAmount1").val(),
        val4 = $("#DDAmount2").val(),
        val5 = $("#DDAmount3").val(),
        val6 = $("#DDAmount4").val(),
        val77 = $("#DDAmount7").val(),
        val8 = $("#DDAmount8").val(),
        val9 = $("#DDAmount9").val(),
        val10 = $("#DDAmount10").val(),
        val11 = $("#DDAmount11").val(),
        val7 = $("#Salary").val(),
         AA = $("#Allowances").val();

   result = "",
    Final = "";
    if (val7.length > 0) { 
        result = (parseInt(val1) + parseInt(val2) + parseInt(val3) + parseInt(val4) + parseInt(val5) + parseInt(val6) + parseInt(val77) + parseInt(val8) + parseInt(val9) + parseInt(val10) + parseInt(val11));
    }


    $("#Deductions").val(result);
    Final = ((parseInt(AA) - parseInt(result)));
    $("#NetAmount").val(Final);
    //$("#NetAmount").val(result);

});