import { connectDB } from "@/lib/mongodb"
import Car from "@/models/Car"
import { NextResponse } from "next/server"



export async function GET(){
    await connectDB()

    const cars = await Car.find().sort({createdAt: -1})

    return NextResponse.json(cars)
}

export async function POST(request: Request){
try{
await connectDB()

    const body = await request.json()

    if(!body.make||!body.model||body.year === null || body.price === null ){

        return NextResponse.json({error: "error missing fields required"}, { status: 400 })
    }
        const created = await Car.create(body)

        return NextResponse.json(created,{status:201})
    

    }catch(error:  any){
    return NextResponse.json({   error: "Failed to create car", details: String(error?.message ?? error)}, { status: 400 });
    }
}
