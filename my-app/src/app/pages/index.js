export default function Index() {
    return (
       <section className="m-5 shadow-sm shadow-gray-500 border border-gray-300 bg-white flex flex-col items-center rounded-sm p-4">
            <h1>Cole sua URL para ser encurtada</h1>     
            <div className="p-1">
                <form method="post" action="/api/enviarUrl">
                    <input className="border-2 p-1" type="text" name="link" placeholder="Cole o Link"/>
                    <input className="border-2 p-1 ml-1" type="submit" value="Encurtar"/>
                </form>
            </div>
       </section>     
    )
}
