$(window).resize(function(){
  if($(window).width() > 769) {
    $('.search-bar').css('display','block');
  }
  else {
    $('.search-bar').css('display','none');
  }
})

$('#btn-search').click(function(){
  $('.search-bar').toggle('fade');
})

$('#btn-search-close').click(function(){
  $('.search-bar').toggle('fade');
})

$(document).ready(function() {
  $('#categories').owlCarousel({
    loop: true,
    margin: 24,
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 2,
      },
      1000: {
        items: 3,
      }
    }
  })

  $('#fb').owlCarousel({
    loop: true,
    margin: 24,
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
      },
    }
  })

  $('#brands').owlCarousel({
    loop: true,
    margin: 24,
    responsiveClass: true,
    autoplay: true,
    autoplayTimeout: 2000,
    autoplayHoverPause: true,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 3,
      },
      1000: {
        items: 5,
      }
    }
  })
})

