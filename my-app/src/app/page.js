import Header from './pages/header'
import Footer from './pages/footer'
import Index from './pages/index'
import Head from "next/head";

export const metadata = {
  title: "Encurtador de URLs",
};

export default function Home() {
  return (
    <>
      <Head>
        <title>Encurtador de URLs</title>
      </Head>  
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Index />
        </main>
        <Footer />
      </div>
    </>
  );
}
