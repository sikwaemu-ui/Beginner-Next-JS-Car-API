import { connectDB } from "@/lib/mongodb";
import Car from "@/models/Car";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(
    request: Request, 
    context: {params: Promise<{id:string}>})

    {
    await connectDB()
    
    const {id} = await context.params
    const car = await Car.findById(id)

    if(!car){
        return NextResponse.json({error:"car not found"}, {status: 404})
    }

    return NextResponse.json(car)
}



export async function PATCH( request: Request, context:{params: Promise<{id:string}>}){
 
 try{
    await connectDB()

const {id} = await context.params  
if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid car id" }, { status: 400 })
}
const body = await request.json()


  delete body._id
  delete body.createdAt
  delete body.updatedAt

const updated = await Car.findByIdAndUpdate(id, body,{
    new: true,
    runValidators: true,
})
if(!updated){
    return NextResponse.json({ error: "Car not found" }, { status: 404 })
}
return NextResponse.json(updated)
 }catch(error: any){
 
    
return NextResponse.json( { error: "Failed to update car", details: String(error?.message ?? error) },
      { status: 400 })
 }
    


}








export async function PUT(request: Request, context:{params: Promise<{id:string}>}){
try{


await connectDB()
const {id} = await context.params
if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid car id" }, { status: 400 })
}
const body = await request.json()




if(!body.make||!body.model||!body.year === null||!body.price === null){
    return NextResponse.json({error:"missing required fields"},{status: 400})
}
 const updated = await Car.findByIdAndUpdate(id, body,{
    new: true,
    overwrite: true,
    runValidators: true,
 })


if(!updated){
    return NextResponse.json({error:"Car not found"}, {status:404})
}

return NextResponse.json(updated)

}catch(error: any){
    return NextResponse.json( { error: "Failed to update car", details: String(error?.message ?? error) },
      { status: 400 })
}

}

export async function DELETE(request: Request, context:{params: Promise<{id: string}>}){
try{


await connectDB()

const {id} = await context.params

const body = await request.json()


const deleted = await Car.findByIdAndDelete(id)


if(!deleted){
    return NextResponse.json({error:"failed to find car"},
{status:404})
}


return NextResponse.json(deleted)
}catch(error: any){
   return NextResponse.json({error:"failed to delete car", details: String(error?.message ?? error)},
{status:404})
}
}






















