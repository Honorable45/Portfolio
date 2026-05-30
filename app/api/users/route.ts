
export async function GET(){
    const users=[
        {id:1,name:"John Doe",email:"john.doe@example.com"},
        {id:2,name:"Jane Smith",email:"jane.smith@example.com"}
    ];
    return Response.json(users);
}

export async function POST(request:Request){
    const body=await request.json();
    console.log(body);
    const newUser=[
        {id:3,name:body.name,email:body.email}
    ]
    return Response.json(newUser,{status:201});
}