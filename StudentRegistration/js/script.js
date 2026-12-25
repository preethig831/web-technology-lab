$(function () {
  $('#address').on('input', function () { $('#count').text(this.value.length + '/250'); });
  $('#mobile').on('input', function () { this.value = this.value.replace(/\D/g, ''); });

  $('form').on('reset', function () {
    $('.err').text(''); $('.bad').removeClass('bad'); $('#count').text('0/250');
  }).on('submit', function (e) {
    var ok = true;
    function check(sel, good, msg) {
      var el = $(sel);
      el.toggleClass('bad', !good);
      el.closest('input, select, textarea, div').first().nextAll('.err').first().text(good ? '' : msg);
      if (!good) ok = false;
    }
    var today = new Date().toLocaleDateString('en-CA'), dob = $('#dob').val();
    check('#name', /^[A-Za-z .]{3,50}$/.test($.trim($('#name').val())), 'Use letters only (at least 3)');
    check('#email', /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($.trim($('#email').val())), 'Enter a valid email');
    check('#mobile', /^[6-9]\d{9}$/.test($('#mobile').val()), 'Enter 10 digits starting with 6 to 9');
    check($('[name=gender]').parent(), $('[name=gender]:checked').length > 0, 'Select a gender');
    check('#dob', dob !== '' && dob <= today, 'Enter a valid date of birth');
    check('#course', $('#course').val() !== '', 'Select a course');
    check('#address', $.trim($('#address').val()).length >= 10, 'Enter at least 10 characters');
    if (!ok) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: $('.bad').first().offset().top - 40 }, 300);
    }
  });
});
