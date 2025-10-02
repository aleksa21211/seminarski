jQuery(document).ready(function(){
  /* Add first gallery click */
  jQuery(document).on("click", "#bwg_add_first_gallery", function() {
    bwg_add_first_gallery(this);
  });

  /* Step change click which is worked from "Got it" or "Skip sign up" */
  jQuery(document).on("click", '.bwg_onboarding_step_change', function(event) {
    bwg_onboarding_step_change(this);
  });

  /* Sign up click */
  jQuery(document).on("click", '.bwg_onboarding_signup_button', function(event) {
    bwg_install_booster_plugin(this);
  });
});

/* Create first gallery ajax action */
function bwg_add_first_gallery() {
  var bwg_error = jQuery(".bwg_error");
  bwg_error.addClass("bwg_hidden");
  var name = jQuery("#name").val();
  if( name == '' ) {
    bwg_error.removeClass("bwg_hidden").text(onboarding.required_title_msg);
    return;
  }
  jQuery("#bwg_add_first_gallery").empty().append("<span></span>").addClass("bwg_onboarding_button_loading");
  var bwg_nonce = jQuery("#bwg_nonce").val();
  jQuery.ajax( {
    url: ajaxurl,
    type: "POST",
    data: {
      action: "onboarding_ajax",
      task: "add_first_gallery",
      name: name,
      bwg_nonce: bwg_nonce
    },
    success: function (response) {
      if( response.success ){
        window.location.href = onboarding.edit_page+'&current_id='+response.data.id;
      }
    },
    error: function () {
      window.location.href = onboarding.gallery_list_page;
    },
    complete: function () {
      jQuery("#bwg_add_first_gallery").removeClass("bwg_onboarding_button_loading").text(onboarding.proceed);
    },
  });
}

/* Step change */
function bwg_onboarding_step_change(that) {
  var onboarding_step = jQuery(that).data("onboarding_step");
  jQuery(".bwg_onboarding_button.bwg_onboarding_step_change").empty().append("<span></span>").addClass("bwg_onboarding_button_loading");
  jQuery.ajax( {
    url: ajaxurl,
    type: "POST",
    data: {
      action: "onboarding_ajax",
      task: "onboarding_step_change",
      onboarding_step: onboarding_step,
      bwg_nonce: onboarding.bwg_nonce
    },
    success: function (response) {
      if ( response.indexOf('two-container') > -1 ) {
        bwg_onboarding_step_change(that);
        return;
      }
      jQuery(document).find(".bwg_onboarding_container").replaceWith(response);
    },
    error: function() {
      window.location.href = onboarding.onboarding_page;
    },
  });
}

/**
 * Install/activate the plugin.
 *
 * @param that object
 */
function bwg_install_booster_plugin( that ) {
  var bwg_error = jQuery(".bwg_error");
  bwg_error.addClass("bwg_hidden");
  if ( jQuery(that).hasClass("bwg-disable-link") ) {
    return;
  }

  jQuery(".bwg_onboarding_button").empty().append("<span></span>").addClass("bwg_onboarding_button_loading");

  jQuery.ajax( {
    url: ajaxurl,
    type: "POST",
    dataType: "text",
    data: {
      action: "twb",
      task: "install_booster",
      speed_ajax_nonce: onboarding.speed_ajax_nonce
    },
    success: function() {
      bwg_onboarding_step_change(jQuery(".bwg_onboarding_button"));
    },
    error: function() {
      jQuery(that).removeClass('twb-disable-link');
      jQuery(".bwg_error").text(onboarding.something_wrong).removeClass("bwg_hidden");
      bwg_onboarding_button.removeClass("bwg_onboarding_button_loading").text(onboarding.install);
    },
  });
}
