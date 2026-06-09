import FramerStyleGlassNavbar from "@/components/sidebar";
import MinimalProductCard from "@/components/productcard";

export default function Home() {
  return (<>
        <FramerStyleGlassNavbar/>
        <MinimalProductCard id="3" name="dselva" price="32" stock={3}/>
        <MinimalProductCard id="1" name="dselva" price="32" stock={3}/>
  </>
  );
}
