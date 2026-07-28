//novas mascaras	

jQuery(function($){
	$('.valor').priceFormat({
		prefix: '',
		centsSeparator: ',',
		thousandsSeparator: '.'
	});

	$(".data").mask("99/99/9999",{prefix: '', placeholder:" "});
	$(".ano").mask("9999",{prefix: '', placeholder:" "});
	$(".competencia").mask("99/9999",{placeholder:" "});
	$(".fone").mask("99 9999-9999",{placeholder:" "});
	$(".cep").mask("99.999-999",{placeholder:" "});
	$(".cnpj").mask("99.999.999/9999-99",{placeholder:" "});
	$(".cpf").mask("999.999.999-99",{placeholder:" "});
	$(".hora").mask("99:99",{placeholder:" "});
	$(".mesano").mask("99/9999",{placeholder:" "});
	$(".ticket").mask("***-***-***",{placeholder:" "});
	$(".rg").mask("99.999.999-9",{placeholder:" "});


    $('.celular').focusout(function(){
        var phone, element;
        element = $(this);
        element.unmask();
        phone = element.val().replace(/\D/g, '');
        if(phone.length > 10) {
            element.mask("99 99999-999?9");
        } else {
            element.mask("99 9999-9999?9");
        }
    }).trigger('focusout');
});
