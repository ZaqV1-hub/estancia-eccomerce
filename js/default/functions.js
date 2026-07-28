var errorControl = {};
/**
 * Função que efetua o set de erros de formulários a partir do nome dos fields.
 * @param {type} erros
 * @returns {undefined}
 */
function setErrors(erros, fllimpar) {
    $("span.error").prev('br').remove();
    $("span.error").remove();
    $(".error").removeClass('error');

    if(fllimpar != 's') {
        try {
            $.each(erros, function (name, mensagem) {
                var $field = $('#' + name);
                if ($field.length === 0) {
                    return;
                }
                var $target = $field;
                var customTarget = $field.data('error-target');
                if (customTarget) {
                    var $custom = $(customTarget);
                    if ($custom.length) {
                        $target = $custom;
                    }
                }
                $field.addClass('error');
                if ($target[0] !== $field[0]) {
                    $target.addClass('error');
                }

                var parent = $target.parent().prop("tagName");
                var elementType = $target.prop("type");

                if(elementType == 'radio'){
                    $target.addClass('error').parent().after('<br><span class="error">' + mensagem + '</span>');
                }else {
                    if (parent === 'SPAN') {
                        $target.parent().after('<br><span class="error">' + mensagem + '</span>');
                    } else {
                        $target.after('<br><span class="error">' + mensagem + '</span>');
                    }
                }
            });
        }catch(err){}
    }
}


/*/////////// FUNCOES GERAIS DO SISTEMA ////////////////////////////////////////////////////////////////////////////////*/

function callAjax(url, params, type){
	if(type === undefined){
		type = 'json';
	}

	return $.ajax({
		url: baseUrl(url),
		encoding: "UTF-8",
		dataType: type,
		type: 'POST',
		data: params,
		success: function(response){

		}
	});
}