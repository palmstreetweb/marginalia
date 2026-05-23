import Nav from "@/components/Nav";
import Masthead from "@/components/Masthead";
import Contents from "@/components/Contents";
import Lede from "@/components/Lede";
import Contributors from "@/components/Contributors";
import Bookshelf from "@/components/Bookshelf";
import Subscribe from "@/components/Subscribe";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-grow">
        <Masthead />
        <Contents />
        <Lede />
        <Contributors />
        <Bookshelf />
        <Subscribe />
      </main>
      <Footer />
    </>
  );
}
