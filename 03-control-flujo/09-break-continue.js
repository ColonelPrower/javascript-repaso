let i = 0 
while (i<6){
    i++
    if(i===2){
        continue //ignora el codigo siguiente y vuelve a iterar
    }

    if(i===4){
        break //rompe el loop y no vuelve a iterar
    }
    console.log(i)
}