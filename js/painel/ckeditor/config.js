/**
 * @license Copyright (c) 2003-2013, CKSource - Frederico Knabben. All rights reserved.
 * For licensing, see LICENSE.html or http://ckeditor.com/license
 */

CKEDITOR.editorConfig = function( config ) {
	// Define changes to default configuration here.
	// For complete reference see:
	// http://docs.ckeditor.com/#!/api/CKEDITOR.config

	// The toolbar groups arrangement, optimized for two toolbar rows.
	config.toolbarGroups = [
		{ name: 'clipboard',   groups: [ 'clipboard', 'undo' ] },
		{ name: 'editing',     groups: [ 'find', 'selection', 'spellchecker' ] },
		{ name: 'links' },
		{ name: 'insert' },
		{ name: 'forms' },
		{ name: 'tools' },
		{ name: 'document',	   groups: [ 'mode', 'document', 'doctools' ] },
		{ name: 'others' },
		'/',
		{ name: 'basicstyles', groups: [ 'basicstyles', 'cleanup' ] },
		{ name: 'paragraph',   groups: [ 'list', 'indent', 'align', 'bidi' ] },
		{ name: 'styles' },
		{ name: 'colors' },
		//{ name: 'about' }
	];

	// Remove some buttons provided by the standard plugins, which are
	// not needed in the Standard(s) toolbar.
	config.removeButtons = 'Underline,Subscript,Superscript';

	// Set the most common block elements.
	config.format_tags = 'p;h2;h3;h4;h5;h6';

	// Simplify the dialog windows.
	config.removeDialogTabs = 'image:advanced;link:advanced';
	
	//KCEditor
	config.filebrowserBrowseUrl = baseUrl('js/painel/kcfinder/browse.php?opener=ckeditor&type=files');
    config.filebrowserImageBrowseUrl = baseUrl('js/painel/kcfinder/browse.php?opener=ckeditor&type=images');
    config.filebrowserFlashBrowseUrl = baseUrl('js/painel/kcfinder/browse.php?opener=ckeditor&type=flash');
    config.filebrowserUploadUrl = baseUrl('js/painel/kcfinder/upload.php?opener=ckeditor&type=files');
    config.filebrowserImageUploadUrl = baseUrl('js/painel/kcfinder/upload.php?opener=ckeditor&type=images');
    config.filebrowserFlashUploadUrl = baseUrl('js/painel/kcfinder/upload.php?opener=ckeditor&type=flash');
};
