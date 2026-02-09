$(function () {

    $("#GAmount").keyup(function (e) {

        var val1 = $("#GAmount").val(),
            val2 = $("#Whperc").val(),
            val3 = $("#WAmount").val(),
            final = "",
            result = "";


        if (val1.length > 0) {
            result = val1 * val2 / 100;
        }

        if (val3.length > 0) {
            result = result;
        }

        $("#WAmount").val(Math.round(result,2));
        final = (parseInt(val1) - parseInt(result));
        $("#DebitAmount").val(Math.round(final));


    });
    $("#Whperc").keyup(function (e) {

        var val1 = $("#GAmount").val(),
            val2 = $("#Whperc").val(),
            val3 = $("#WAmount").val(),
            final = "",
            result = "";


        if (val1.length > 0) {
            result = val1 * val2 / 100;
        }

        if (val3.length > 0) {
            result = result;
        }

        $("#WAmount").val(Math.round(result,2));
        final = (parseInt(val1) - parseInt(result));
        $("#DebitAmount").val(Math.round(final,2));


    });







 

    $("#DebitAmount2").keyup(function (e) {

        var val1 = $("#DebitAmount2").val(),
            val2 = $("#cAmount").val(),

            result = "";


        if (val1.length > 0) {
            result = val2 - val1;
        }



        //if (val2.length > 0) {
        //    result = val1 * val2;
        //}

        $("#DebitAmount").val(Math.round(result,2));

    });
});



$("#EditPcs,#EditRate,#EditAmount,#EditTax, #EditLessWhAmt").bind("propertychange change keyup paste input", function () {
    var val1 = $("#EditQuantity").val(),
        val2 = $("#EditRate").val(),
         val3 = $("#EditAmount").val(),
         val4 = $("#EditTax").val(),
         val5 = $("#EditWhTax").val(),
        val6 = $("#EditLessWhAmt").val(),
        
           TaxAmt = ""
    result = "";
    result2 = "";
    result3 = "";
    
    if (val1.length > 0) {
        result = val1 * val2;
    }


    if (val2.length > 0) {
        result = val1 * val2;
    }
    if (val4.length > 0) {
        TaxAmt = val3 * val4 / 100;
    }
    //if ((val7.val()) = null) {
    //    val7.val() = 0;
    //}
    
    if (val5.length > 0) {
        result2 = (parseInt(TaxAmt) ) * parseInt(val5) / 100;
    }
    if (val6.length > 0) {
        result3 = (parseInt(result) + (parseInt(TaxAmt) ) - (parseInt(result2) + parseInt(val6)));
    }


    $("#EditAmount").val(Math.round(result,2));
    $("#EditTaxAmount").val(Math.round(TaxAmt,2));
    $("#EditWhTaxAmount").val(Math.round(result2,2));
    $("#EditNetAmount").val(parseInt(Math.round(result3,2)));

});


$("#Pcs,#Rate,#Amount,#Tax,#WhTax, #LessWhAmt").bind("propertychange change keyup paste input", function () {
    var val1 = $("#Pcs").val(),
       val2 = $("#Rate").val(),
        val3 = $("#Amount").val(),
        val4 = $("#Tax").val(),
        val5 = $("#WhTax").val(),
       val6 = $("#LessWhAmt").val(),

          TaxAmt = ""
    result = "";
    result2 = "";
    result3 = "";

    if (val1.length > 0) {
        result = val1 * val2;
    }


    if (val2.length > 0) {
        result = val1 * val2;
    }
    if (val4.length > 0) {
        TaxAmt = val3 * val4 / 100;
    }
    //if ((val7.val()) = null) {
    //    val7.val() = 0;
    //}

    if (val5.length > 0) {
        result2 = Math.round((parseInt(TaxAmt)) * parseInt(val5) / 100,2);
    }
    if (val6.length > 0) {
        result3 = Math.round((parseInt(result) + (parseInt(TaxAmt)) - (parseInt(result2) + parseInt(val6))),2);
    }


    $("#Amount").val(Math.round(result,2));
    $("#TaxAmount").val(Math.round(TaxAmt,2));
    $("#WhTaxAmount").val(Math.round(result2,2));
    $("#NetAmount").val(parseInt(Math.round(result3,2)));

});
$("#Packing, #Pcs, #Quantity, #Rate").bind("propertychange change keyup paste input", function () {
    var val1 = $("#Packing").val(),
        val2 = $("#Pcs").val(),
        val3 = $("#Quantity").val(),
      val4 = $("#Rate").val(),

      result = "",
      result2 = "";

    val1 = 1;
    val3 = val2;

    if (val1.length > 0) {
        result = val1 * val2;
    }

    if (val2.length > 0) {
        result = val1 * val2;
    }

    if (val3.length > 0) {
        result2 = (val1 * val2) * val4;
    }

    if (val4.length > 0) {
        result2 = (val1 * val2) * val4;
    }
    $("#Quantity").val(Math.round(result,2));
    $("#Amount").val(Math.round(result2,2));
});


$("#EditPacking, #EditPcs, #EditQuantity, #EditRate").bind("propertychange change keyup paste input", function () {
    var val1 = $("#EditPacking").val(),
        val2 = $("#EditPcs").val(),
        val3 = $("#EditQuantity").val(),
      val4 = $("#EditRate").val(),


      result = "",
      TaxAmt = "",
      result2 = "";

    val1 = 1;
    val3 = val2;

    if (val1.length > 0) {
        result = val1 * val2;
    }

    if (val2.length > 0) {
        result = val1 * val2;
    }

    if (val3.length > 0) {
        result2 = (val1 * val2) * val4;
    }

    if (val4.length > 0) {
        result2 = (val1 * val2) * val4;;
    }

    $("#EditQuantity").val(Math.round(result,2));
    $("#EditAmount").val(Math.round(result2,2));
  

});