

export const revalidate=5;
export default async function serId({params}) {
    const {webId, serId}=await params
    const date = new Date().toLocaleString();
    console.log(await params);
    return(<>
    <h2> you clicked on  sevice no {serId} inside webdevelopment id {webId}</h2>
    <h2>{date} </h2>
    </>
    )
    
}

export async function generateStaticParams() {
    
    const response= await fetch('https://jsonplaceholder.typicode.com/posts')
    const data=await response.json()

    console.log(data);

    return data.slice(0, 10).map((post) => ({
        webId: "web-apps",       // This MUST match the folder name [webId]
        serId: post.id.toString(), // This MUST match the folder name [serId]
    }));

}