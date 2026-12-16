function mockData(){
    return new Promise((resolve)=>{
        resolve({
            books:[
              {id:1, title:  "Name of wind",},
                {id:2, title: "The Wise Man's Fear"},
                {id:3, title: "Kings pride"},
                {id: 4, title:    "Oliver Twist"}
            ]
        })
    })
}

export default mockData
