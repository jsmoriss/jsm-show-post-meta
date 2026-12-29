
const jsmspmBlockEditor = ( function(){

	const pluginId          = 'jsmspm';
	const adminPageL10n     = 'jsmspmAdminPageL10n';
	const getCurrentPostId  = wp.data.select( 'core/editor' ).getCurrentPostId;
	const isSavingMetaBoxes = wp.data.select( 'core/edit-post' ).isSavingMetaBoxes;

	var wasSavingCheck = false;

	return {

		refreshPostbox: function(){	// Called by wp.data.subscribe().

			var isSavingCheck = isSavingMetaBoxes();	// Check if saving metaboxes.

			if ( wasSavingCheck && ! isSavingCheck ) {	// Check if done saving metaboxes.

				var postId = getCurrentPostId();

				sucomEditorPostbox( pluginId, adminPageL10n, postId );	// Refresh our metabox(es).
			}

			wasSavingCheck = isSavingCheck;
		},
	}
})();

wp.data.subscribe( jsmspmBlockEditor.refreshPostbox );

