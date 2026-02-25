function TouristPlace({palceName, desc, img, whenToVisit, ratings, price}){
    return(
        <>
        <div className="w-[260px] h-[300px] border p-1 border-gray-300 rounded-xl m-8 object-cover relative" onClick={()=>{
            alert(`visit ${palceName} in ${whenToVisit}`)
        }}  >
            <div className="relative">
                <img className="rounded-xl w-[260px] h-[160px]" src={img} alt="" />
                <div className="absolute top-2 right-2">
                    <p className=" text-yellow-200 w-full bg-orange-600 rounded-xl px-2 " >{ratings}</p>
                </div>
            </div>
            

            <div className="flex justify-between items-center mt-2">
                <h1 className="text-xl font-semibold mt-2" >{palceName}</h1>

                {
                    price<15000?<p className=" bg-green-300  rounded-xl px-2 " >Cheaper</p> : <p className=" bg-green-300  rounded-xl px-2 " >Expensive</p>
                }

                


            </div>
            
            
                <p className="text-sm text-gray-500" >{desc}</p>
            
            
           
           
            
            
        </div>
        </>
    
    )

}
export default TouristPlace;