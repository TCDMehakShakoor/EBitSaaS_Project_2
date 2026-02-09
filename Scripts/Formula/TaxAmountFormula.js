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
        $("#Amount").val(Math.round(result,2));
        $("#NetAmount").val(result);
        
    });

    $("#Tax, #FGst").bind("propertychange change keyup paste input", function () {
        var val1 = $("#Quantity").val(),
            val2 = $("#Rate").val(),
             val3 = $("#Amount").val(),
             val4 = $("#Tax").val(),
              val5 = $("#WhTax").val(),
              val6 = $("#LessWhAmt").val(),
               val7 = $("#FGst").val(),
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
     
        if (val5.length > 0) {
            result2 = parseInt(TaxAmt) * (parseInt(val5) + parseInt(val7)) / 100;
        }
        if (val7.length > 0) {
            result2 = parseInt(TaxAmt) * (parseInt(val5) + parseInt(val7)) / 100;
        }
        if (val6.length > 0) {
            result3 = (parseInt(result) + parseInt(TaxAmt) + parseInt(result2) - parseInt(val6));
        }
     
        
        $("#TaxAmount").val(TaxAmt);
        $("#WhTaxAmount").val(result2);
        $("#Amount").val(result);
        //$("#NetAmount").val(parseInt(result) + parseInt(TaxAmt) + parseInt(result2));
        $("#NetAmount").val(parseInt(result3));

    });


    //$("#EditQuantity, #EditRate").bind("propertychange change keyup paste input", function () {
    //    var val1 = $("#EditQuantity").val(),
    //        val2 = $("#EditRate").val(),


    //      result = "";
    //    if (val1.length > 0) {
    //        result = val1 * val2;
    //    }


    //    if (val2.length > 0) {
    //        result = val1 * val2;
    //    }
    //    $("#EditAmount").val(result);

    //    $("#EditNetAmount").val(result);
    //});

    //$("#Packing, #Pcs, #Quantity, #Rate").bind("propertychange change keyup paste input", function () {
    //    var val1 = $("#Packing").val(),
    //        val2 = $("#Pcs").val(),
    //        val3 = $("#Quantity").val(),
    //      val4 = $("#Rate").val(),
    //       val5 = $("#Tax").val(),
    //      result = "",
    //      TaxAmt = "",
    //      result2 = "";


    //    if (val1.length > 0) {
    //        result = val1 * val2;
    //    }

    //    if (val2.length > 0) {
    //        result = val1 * val2;
    //    }

    //    if (val3.length > 0) {
    //        result2 = (val1 * val2) * val4;
    //    }

    //    if (val4.length > 0) {
    //        result2 = (val1 * val2) * val4;
    //    }
    //    if (val5.length > 0) {
    //        TaxAmt = ((result2 * val5) / 100);
    //    }

    //    $("#Quantity").val(result);
    //    $("#Amount").val(result2);
    //    $("#TaxAmount").val(TaxAmt);
    //    $("#NetAmount").val(result2 + TaxAmt);
    //});


    $("#EditPacking, #EditPcs, #EditQuantity, #EditRate").bind("propertychange change keyup paste input", function () {
        var val1 = $("#EditPacking").val(),
            val2 = $("#EditPcs").val(),
            val3 = $("#EditQuantity").val(),
          val4 = $("#EditRate").val(),
           val5 = $("#EditTax").val(),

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
        //if (val5.length > 0) {
        //    TaxAmt = ((result2 * val5) / 100);
        //}
        $("#EditQuantity").val(result);
        $("#EditAmount").val(Math.round(result2,2));
        //$("#EditTaxAmount").val(TaxAmt);
        //$("#EditNetAmount").val(result2 + TaxAmt);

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

//$("#WhTax").bind("propertychange change keyup paste input", function () {
//    var val1 = $("#Quantity").val(),
//        val2 = $("#Rate").val(),
//         val3 = $("#Amount").val(),
//         val4 = $("#Tax").val(),
//         val5 = $("#TaxAmount").val(),
//         val6 = $("#WhTax").val(),
//           TaxAmt = ""
//    result = "";
//    if (val1.length > 0) {
//        result = val1 * val2;
//    }


//    if (val2.length > 0) {
//        result = val1 * val2;
//    }
//    if (val6.length > 0) {
//        TaxAmt = val5 * val6 / 100;
//    }



//    $("#WhTaxAmount").val(TaxAmt);
//    //$("#Amount").val(result);
//    $("#NetAmount").val(result + parseInt(val5) + parseInt(TaxAmt));

//});



//$("#EditWhTax").bind("propertychange change keyup paste input", function () {
//    var val1 = $("#EditQuantity").val(),
//        val2 = $("#EditRate").val(),
//         val3 = $("#EditAmount").val(),
//         val4 = $("#EditTax").val(),
//          val5 = $("#EditTaxAmount").val(),
//         val6 = $("#EditWhTax").val(),
//           TaxAmt = ""
//    result = "";
//    if (val1.length > 0) {
//        result = val1 * val2;
//    }


//    if (val2.length > 0) {
//        result = val1 * val2;
//    }
//    if (val4.length > 0) {
//        TaxAmt = val5 * val6 / 100;
//    }



//    $("#EditWhTaxAmount").val(TaxAmt);
//    $("#EditNetAmount").val(result + parseInt(val5) + parseInt(TaxAmt));
//    //$("#EditAmount").val(result);
//    //$("#EditNetAmount").val(result + TaxAmt);

//});

//$("#LessWhAmt").bind("propertychange change keyup paste input", function () {
//    var val1 = $("#Quantity").val(),
//            val2 = $("#Rate").val(),
//             val3 = $("#Amount").val(),
//             val4 = $("#Tax").val(),
//              val5 = $("#WhTax").val(),
//               val6 = $("#LessWhAmt").val(),
//               TaxAmt = ""
//    result = "";
//    result2 = "";
//    result3 = "";
//    if (val1.length > 0) {
//        result = val1 * val2;
//    }


//    if (val2.length > 0) {
//        result = val1 * val2;
//    }
//    if (val4.length > 0) {
//        TaxAmt = val3 * val4 / 100;
//    }

//    if (val5.length > 0) {
//        result2 = parseInt(TaxAmt) * parseInt(val5) / 100;
//    }
//    if (val6.length > 0) {
//        result3 = parseInt(val6);
//    }

//    $("#NetAmount").val((parseInt(result) + parseInt(TaxAmt) + parseInt(result2) - result3));

//});

//$("#EditLessWhAmt").bind("propertychange change keyup paste input", function () {
//    var val1 = $("#EditQuantity").val(),
//        val2 = $("#EditRate").val(),
//         val3 = $("#EditAmount").val(),
//         val4 = $("#EditTax").val(),
//         val5 = $("#EditWhTax").val(),
//         val6 = $("#EditLessWhAmt").val(),
//           val7 = $("#EditFGst").val(),
//           TaxAmt = ""
//    result = "";
//    result2 = "";
//    result3 = "";
//    if (val1.length > 0) {
//        result = val1 * val2;
//    }


//    if (val2.length > 0) {
//        result = val1 * val2;
//    }
//    if (val4.length > 0) {
//        TaxAmt = val3 * val4 / 100;
//    }
//    if (val5.length > 0) {
//        result2 = parseInt(TaxAmt) * parseInt(val5) / 100;
//    }
//    if (val6.length > 0) {
//        result3 = parseInt(val6);  
//    }
    


//    //$("#EditTaxAmount").val(TaxAmt);
//    //$("#EditWhTaxAmount").val(result2);
//    //$("#EditAmount").val(result);
//    $("#EditNetAmount").val((parseInt(result) + parseInt(TaxAmt) + parseInt(result2) - result3));

//});


$("#EditPcs,#EditRate,#EditAmount,#EditTax, #EditWhTax,#EditLessWhAmt,#EditFGst").bind("propertychange change keyup paste input", function () {
    var val1 = $("#EditQuantity").val(),
        val2 = $("#EditRate").val(),
         val3 = $("#EditAmount").val(),
         val4 = $("#EditTax").val(),
         val5 = $("#EditWhTax").val(),
        val6 = $("#EditLessWhAmt").val(),
        val7 = $("#EditFGst").val(),
           TaxAmt = ""
    result = "";
    result2 = "";
    result3 = "";
    FGstAmount = "";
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
    if (val7.length > 0) {
        FGstAmount = parseInt(val3) * parseInt(val7) / 100;
    }
    if (val5.length > 0) {
        result2 = (parseInt(TaxAmt) + parseInt(FGstAmount) + parseInt(result)) * parseInt(val5) / 100;
    }
    if (val6.length > 0) {
        result3 = (parseInt(result) + (parseInt(TaxAmt) + parseInt(FGstAmount)) + parseInt(result2) - parseInt(val6));
    }


    $("#EditAmount").val(Math.round(result,2));
    $("#EditTaxAmount").val(Math.round(TaxAmt,2) + Math.round(FGstAmount,2));
    $("#EditWhTaxAmount").val(Math.round(result2,2));
    $("#EditNetAmount").val(parseInt(Math.round(result3,2)));

});


$("#Pcs,#Rate,#Amount,#Tax, #WhTax,#LessWhAmt,#FGst").bind("propertychange change keyup paste input", function () {
    var val1 = $("#Quantity").val(),
        val2 = $("#Rate").val(),
         val3 = $("#Amount").val(),
         val4 = $("#Tax").val(),
         val5 = $("#WhTax").val(),
        val6 = $("#LessWhAmt").val(),
        val7 = $("#FGst").val(),
           TaxAmt = ""
    result = "";
    result2 = "";
    result3 = "";
    FGstAmount = "";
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
    if (val7.length > 0) {
        FGstAmount = parseInt(val3) * parseInt(val7) / 100;
    }
    if (val5.length > 0) {
        //result2 = (parseInt(TaxAmt) + parseInt(FGstAmount)) * parseInt(val5) / 100;
        result2 = (parseInt(TaxAmt) + parseInt(FGstAmount) + parseInt(result)) * parseInt(val5) / 100;
    }
    if (val6.length > 0) {
        result3 = (parseInt(result) + (parseInt(TaxAmt) + parseInt(FGstAmount)) + parseInt(result2) - parseInt(val6));
    }


    $("#Amount").val(Math.round(result,2));
    $("#TaxAmount").val(Math.round(TaxAmt,2) + Math.round(FGstAmount,2));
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
        result2 = (val1 * val2) * val4;;
    }
    $("#Quantity").val(result);
    $("#Amount").val(Math.round(result2,2));
});