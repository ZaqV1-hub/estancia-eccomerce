function deleteTempFile(tempController, carId, file, uploaderId, callback)
{
	jConfirm('Deseja realmente remover o arquivo ' + file + ' ?', 'Remover arquivo', function(confirm){
		if(confirm){
			$.post(baseUrl(tempController + '/delete-temp/id/' + carId), {file: file}, function(data){
				if(data.status == 0){
					getTempFiles(tempController, carId, uploaderId);
					if(typeof(callback) == 'function'){
						callback();
					}
                    $('#' + uploaderId).show();
				}

			}, 'json');
		}
	});
}

function getTempFiles(tempController, carId, uploaderId)
{
	$("#" + uploaderId + "_files").load(baseUrl(tempController + '/get-files/id/' + carId));
}

function deleteRecord(url, params, redirect){
	jConfirm(params.msg, params.title, function(confirm){
		if(confirm){
			$.post(url, params, function(data){
				if(data.status == 00){
					window.location.href = redirect;
				}else{
					jAlert(data.error, params.title);
				}
			}, 'json');
		}
	});
}

function deleteImgGaleria(url, params){
	jConfirm(params.msg, params.title, function(confirm){
		if(confirm){
			$.post(url, params, function(data){
				if(data.status == 00){
					$("#imagem_" + data.idimg).fadeOut();
					$.post(
						baseUrl('painel/galeria/ordenarimg/'),
						{gid: data.idgaleria, order: data.order},
						function(){}
					,'json');
				}else{
					jAlert(data.error, params.title);
				}
			}, 'json');
		}
	});
}

function geraPermalink(titulo, controller)
{
	if(controller == undefined) {
		controller = 'index';
	}

	if(titulo.length > 0) {
		$.post(baseUrl('painel/' + controller + '/gerapermalink/'), {titulo: titulo}, function(retorno) {
			if(retorno.status == '00') {
				$('#permalink').attr('value', retorno.permalink);
			}
		}, 'json');
	}
}

function changeLegend(id)
{
	if($('#inpLeg'+id) != undefined) {
		$('#inpLeg'+id).remove();
	}

	if($('#okLeg'+id) != undefined) {
		$('#okLeg'+id).remove();
	}

	if($('#cancLeg'+id) != undefined) {
		$('#cancLeg'+id).remove();
	}

	$(".imagem_"+id).fadeIn();
	$(".imagem_"+id).append('<input type="text" name="legenda" maxlength="120" id="inpLeg' + id + '" value="' + $("#imgGal"+id).attr('title') + '" style="width: 118px; float:left; clear:left; border: 1px solid #CCC; height: 20px; color:#333; font-size:11px; background: #FFF;" />');
	$(".imagem_"+id).append('<img id="okLeg' + id + '" alt="Ok" title="Confirmar" src="' + baseUrl('img/painel/accept.gif') + '" style="position: relative; margin-top:2px; float:left; cursor:pointer; width: 16px; height: 16px;" />');
	$(".imagem_"+id).append('<img id="cancLeg' + id + '" alt="Cancelar" title="Cancelar" src="' + baseUrl('img/painel/cancel.png') + '" style="position: relative; margin-top:2px; float:left;cursor:pointer;  width: 16px; height: 16px;" />');

	$("#inpLeg"+id).focus();

	$("#okLeg"+id).click(function(){
		$.post(baseUrl('painel/galeria/updlegenda/'), {id:id, legenda:$('#inpLeg'+id).attr('value')}, function(retorno){
			if(retorno.status == 00){
				$(".imagem_"+id).fadeOut();
				$("#imgGal"+id).attr('title', retorno.legenda);
			}
		}, 'json');
	});

	$("#inpLeg"+id).keypress(function(evt){
		if(evt.keyCode == 13){
			$.post(baseUrl('painel/galeria/updlegenda/'), {id:id, legenda:$('#inpLeg'+id).attr('value')}, function(retorno){
				if(retorno.status == 00){
					$(".imagem_"+id).fadeOut();
					$("#imgGal"+id).attr('title', retorno.legenda);
				}
			}, 'json');
		}
	});

	$("#cancLeg"+id).click(function(){
		$(".imagem_"+id).fadeOut();
	});
}

var errorControl = {};
function setErrors(errors, reset)
{
    if(reset == undefined || reset){
        for(field in errorControl){
            if(errors[field] == undefined){
                errorControl[field].removeClass('erro');
            }
            $('#' + field + '_error').remove();
        }
    }

    for(field in errors){
        if($("#" + field + '_element').length > 0){
            var id = '#' + field + '_element';
        }else{
            var id = '#' + field;
        }

        var message = errors[field];

        $(id).addClass('error');
        $(id).after('<span class="erro">' + message + '</span>');
        errorControl[field] = $(id);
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
function formatNumber(number){
	var num = (number).toLocaleString('pt-BR')
	if(num.split(",").length <= 1){
		num = num + ",00";
	}

	return num;
}
