//$("#Packing, #Pcs").bind("propertychange change keyup paste input", function () {
//    var val1 = $("#Packing").val(),
//        val2 = $("#Pcs").val(),

//      result = "";


//    if (val1.length > 0) {
//        result = val1 * val2;
//    }

//    if (val2.length > 0) {
//        result = val1 * val2;
//    }

//    $("#Quantity").val(result);
//});
$(function () {
    //$("#Pcs").change(function () {
    //    var val1 = $("#Packing").val(),
    //   val2 = $("#Pcs").val(),

    // result = "";


    //    if (val1.length > 0) {
    //        result = val1 * val2;
    //    }

    //    if (val2.length > 0) {
    //        result = val1 * val2;
    //    }

    //    $("#Quantity").val(result);
    //});
    $("#Pcs").bind("propertychange change keyup paste input", function () {
        var val1 = $("#Packing").val(),
         val2 = $("#Pcs").val(),

       result = "";

        
        if (val1.length > 0) {
            result = val1 * val2;
        }

        if (val2.length > 0) {
            result = val1 * val2;
        }

        $("#Quantity").val(result);
    });

    $("#EditPcs").bind("propertychange change keyup paste input", function () {
        var val1 = $("#EditPacking").val(),
         val2 = $("#EditPcs").val(),
         
       result = "";

        
        if (val1.length > 0) {
            result = val1 * val2;
        }

        if (val2.length > 0) {
            result = val1 * val2;
        }

        $("#EditQuantity").val(result);
    });
});