import users from "@/app/migrations/users";

export async function GET() {
    try {
        await users();
        return Response.json({message: "Migration completed."});
    } catch (error) {
        return Response.json({ error }, { status: 500 });
    }
}