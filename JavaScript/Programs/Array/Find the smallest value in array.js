let array2 = [1,2,3,7,0,6,2,3]
let smallest = array2[0]

for(let i=1;i<array2.length;i++)
{
    if(array2[i]<smallest){
smallest=array2[i]
    }
}