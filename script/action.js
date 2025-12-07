// $('.ico_search').click(function(){
//     $('.visual').toggleClass('on');
//     $('.search_box').fadeToggle();
// })

let k = 0
$('.ico_search').click(function(){ //검색아이콘을 누르면
    $('.visual').toggleClass('on'); //on이 보였다 안보였다. (검정색비포)

    if(k == 0){ //클릭하면 변수 0과 같다면
        $('.search_box').fadeIn(300, function(){ //서치박스는 페이드인 에니메이션이 끝나면 새로운 함수를 사용가능
            $('.search_box').animate({top:'50%'},700) //0.7초동안 화면 가운데로 와라
        })
        k = 1; //k에 1을 넣어라
    }
    else { 
        k = 0 //k에 0을 넣어라 
        $('.search_box').fadeOut(300,function(){ //
            $('.search_box').css({top:''}) //top값을 기존과 같게 함
        })
    }
})

$('.btn_close').click(function(){
    $('.visual').removeClass('on');
    $('.search_box').fadeOut(300,function(){
        $('.search_box').css({top:''})
    })
    k=0;
    return false
})
// mobile nav close
$('.mo_close').click(function () {
    $('.mo_wrap').hide();
});