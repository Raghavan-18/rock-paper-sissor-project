         const score=JSON.parse(localStorage.getItem('score')) || {
          wins:0,
          lose:0,
          tie:0
        }
         upscore();
         function computerMove()
         {
         const random = Math.random();
         let computermove ='';
         if(random>=0 && random<1/3)
         {
           computermove = 'Rock';
         }
         else if(random>=1/3 && random<2/3)
         {
          computermove = 'Paper';
         }
         else if(random>=2/3 && random<1)
         {
           computermove = 'Scissors';
         }
         return computermove;
        }
         // player move function
         function playerMove(playermove,computermove){
         let result = '';
         if(playermove==='Rock')
         {       
         if(computermove === 'Rock')
           result = 'tie';
         else if(computermove ==='Paper')
           result ='lose';
         else if(computermove ==='Scissors')
           result ='win';
         }
         else if(playermove ==='Paper')
         {
         if(computermove ==='Rock')
           result = 'win';
         else if(computermove ==='Paper')
           result ='tie';
         else if(computermove ==='Scissors')
           result ='lose';
         }
         else if(playermove ==='Scissors')
         {
         if(computermove === 'Rock')
           result = 'lose';
         else if(computermove ==='Paper')
           result ='win';
         else if(computermove ==='Scissors')
           result ='tie';
         }
         if(result ==='win')
         {
          score.wins +=1;
         }
        else if(result ==='lose')
        {
          score.lose +=1;
        }
        else if (result ==='tie')
        {
          score.tie +=1;
        }
        localStorage.setItem('score',JSON.stringify(score));
        upscore();
        document.querySelector('.js-result')
        .innerHTML=`You ${result}`;
        document.querySelector('.js-moves')
        .innerHTML= `You <img class="move-icon" src="photos/${playermove.toLowerCase()}-emoji.png" alt="">
        vs <img class="move-icon" src="photos/${computermove.toLowerCase()}-emoji.png" alt="">Computer`;
       }
       function upscore(){
        document.querySelector('.score')
        .innerHTML=`Wins: ${score.wins}, Losses: ${score.lose}, Ties: ${score.tie}`;
       }
       function reset(){
        localStorage.removeItem('score');
        score.wins=0;
        score.lose=0;
        score.tie=0;
        document.querySelector('.js-result').innerHTML = '';
        document.querySelector('.js-moves').innerHTML = '';
        upscore();
        }