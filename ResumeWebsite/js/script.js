$(function () {
  $('#menu').on('click', function () { $('nav').slideToggle(); });

  if ($('#typed').length) {
    var roles = ['B.E. CSE Student', 'Web Developer'], r = 0, n = 0;
    setInterval(function () {
      n++;
      $('#typed').text(roles[r].slice(0, n) || ' ');
      if (n > roles[r].length + 12) { n = 0; r = (r + 1) % roles.length; }
    }, 110);
  }

  function reveal() {
    $('.fade').each(function () {
      if ($(this).offset().top < $(window).scrollTop() + $(window).height()) {
        $(this).addClass('show').find('.bar i').each(function () { $(this).width($(this).data('w') + '%'); });
      }
    });
  }
  $(window).on('scroll resize', reveal);
  reveal();

  $('.filter').on('click', function () {
    var f = $(this).data('f');
    $('.filter').removeClass('on');
    $(this).addClass('on');
    $('.project').hide().filter(function () { return f === 'all' || $(this).data('c') === f; }).show();
  });

  $('#contact').on('submit', function (e) {
    e.preventDefault();
    var ok = true;
    function check(id, pattern, msg) {
      var field = $('#' + id), good = pattern.test($.trim(field.val()));
      field.toggleClass('bad', !good);
      field.parent().next('.err').text(good ? '' : msg);
      if (!good) ok = false;
    }
    check('name', /^.{3,}$/, 'Enter at least 3 characters');
    check('email', /^[^@\s]+@[^@\s]+\.[^@\s]+$/, 'Enter a valid email');
    check('phone', /^([6-9]\d{9})?$/, 'Enter a valid 10-digit number');
    check('message', /^[\s\S]{10,}$/, 'Enter at least 10 characters');
    $('.ok').text(ok ? 'Message checked successfully!' : '');
    if (ok) this.reset();
  });
});
