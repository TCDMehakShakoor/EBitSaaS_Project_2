$(function () {

    //$("#EditQuantity, #EditRate,#EditComPerc").bind("propertychange change keyup paste input", function () {
    //    var val1 = $("#EditQuantity").val(),
    //        val2 = $("#EditRate").val(),
    //        val3 = $("#EditComPerc").val(),

    //        result = "";
    //    if (val1.length > 0) {
    //        result = val1 * val2 *val3/100;
    //    }


    //    if (val2.length > 0) {
    //        result = val1 * val2 * val3 / 100;
    //    }
    //    $("#EditCommAmt").val(result);


    //});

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
        
         $("#WAmount").val(result);
         final = (parseInt(val1) - parseInt(result));
         $("#DebitAmount").val(final);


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

        $("#WAmount").val(result);
        final = (parseInt(val1) - parseInt(result));
        $("#DebitAmount").val(final);


    });
    
  
    $("#Quantity, #Rate").bind("propertychange change keyup paste input", function () {
        var val1 = $("#Quantity").val(),
            val2 = $("#Rate").val(),

           
            result = "";
        if (val1.length > 0) {
            result = val1 * val2;
        }


        if (val2.length > 0) {
            result = val1 * val2;
        }

        $("#Amount").val(result);

    });


    $("#EditQuantity, #EditRate").bind("propertychange change keyup paste input", function () {
        var val1 = $("#EditQuantity").val(),
            val2 = $("#EditRate").val(),
       

         
            result = "";


        if (val1.length > 0) {
            result = val1 * val2;
        }


        if (val2.length > 0) {
            result = val1 * val2;
        }


        $("#EditAmount").val(result);
    });
    $("#Quantity, #Rate,#ComPerc").bind("propertychange change keyup paste input", function () {
        var val1 = $("#Quantity").val(),
            val2 = $("#Rate").val(),
            val3 = $("#ComPerc").val(),

            TaxAmt = "",
            result = "";
        if (val1.length > 0) {
            result = val1 * val2;
        }


        if (val2.length > 0) {
            result = val1 * val2;
        }

        if (val3.length > 0) {
            TaxAmt = (val1 * val2) * val3 / 100;
        }
        $("#Amount").val(result);
        $("#CommAmt").val(TaxAmt);
        $("#NetAmount").val(result - TaxAmt);
      
    });

    $("#EditQuantity, #EditRate,#EditComPerc").bind("propertychange change keyup paste input", function () {
        var val1 = $("#EditQuantity").val(),
            val2 = $("#EditRate").val(),
            val3 = $("#EditComPerc").val(),

            TaxAmt = "",
            result = "";


        if (val1.length > 0) {
            result = val1 * val2;
        }


        if (val2.length > 0) {
            result = val1 * val2;
        }
       

        if (val3.length > 0) {
            TaxAmt = (val1 * val2) * val3 / 100;
        }


        $("#EditAmount").val(result);
        $("#EditCommAmt").val(TaxAmt);
        $("#EditNetAmount").val(result - TaxAmt);

    });

    $("#Packing, #Pcs, #Quantity, #Rate").bind("propertychange change keyup paste input", function () {
        var val1 = $("#Packing").val(),
            val2 = $("#Pcs").val(),
            val3 = $("#Quantity").val(),
          val4 = $("#Rate").val(),

          result = "",
          result2 = "";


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
        $("#Quantity").val(result);
        $("#Amount").val(result2);
    });
 

    $("#EditPacking, #EditPcs, #EditQuantity, #EditRate").bind("propertychange change keyup paste input", function () {
        var val1 = $("#EditPacking").val(),
            val2 = $("#EditPcs").val(),
            val3 = $("#EditQuantity").val(),
          val4 = $("#EditRate").val(),

          result = "",
          result2 = "";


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
        $("#EditQuantity").val(result);
        $("#EditAmount").val(result2);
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

        $("#DebitAmount").val(result);

    });
});