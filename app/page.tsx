import Image from "next/image";
import Text from "./components/Text";
import Button from "./components/Button";
import Card from "./components/Card";
import ItemCard from "./components/ItemCard";

export default function Home() {
  return (
    <div>
      <section className="pb-14">
        <div>
          <div className="flex justify-between">
            <div>
              <Text className="font-extrabold text-6xl pb-5">
                <h1>
                  SHOPPING MADE <br></br> EASY AND FUN
                </h1>
              </Text>
              <Text className="pb-5 text-base">
                Lorem ipsum dolor sit amet, consectetur adipiscing
                <br></br> elit. Sit mattis vehicula et justo, lorem
                <br></br> pulvinar ornare aliquam scelerisque
              </Text>
              <div className="flex gap-4 pb-30">
                <Button className=" " variant="primary">
                  SIGN UP
                </Button>
                <Button className=" " variant="secondary">
                  <div className="flex gap-5">
                    <p>SHOP NOW</p>
                    <Image
                      src="/arrow-ios-right.svg"
                      width={20}
                      height={10}
                      alt="Chair-image"
                    />
                  </div>
                </Button>
              </div>
            </div>
            <div>
              {" "}
              <Image
                src="/Rectangle 2.png"
                width={364}
                height={461}
                alt="Chair-image"
                className="pb-10"
              />
            </div>
          </div>
          <div className="flex justify-between">
            <div className="flex gap-10">
              <div className="flex gap-5">
                <Text>INSTAGRAM</Text>
                <Text>TWITTER</Text>
                <Text>FACEBOOK</Text>
                <Text>LINKEDIN</Text>
              </div>
              <Image
                src="/Group 132.png"
                width={15}
                height={10}
                alt="eCom-logo"
              />
            </div>
            <div className="flex">
              <Image
                src="/Group 11.png"
                width={30}
                height={30}
                alt="eCom-logo"
              />
              <Image
                src="/Rectangle 9.png"
                width={30}
                height={30}
                alt="eCom-logo"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="pb-10">
        <text className="mb-5">COLLECTIONS</text>
        <div className="flex gap-5 pt-10 ">
          <Card className="border " />
          <Card className="border" />
          <Card className="border " />
        </div>
      </section>
      <hr className="pb-20"></hr>
      <section className="w-full border p-10 mb-20">
        <Text className="pb-5">ABOUT US</Text>
        <Text className="pb-5">
          Lorem ipsum dolor sit amet, consectetur<br></br> adipiscing elit. Sit
          mattis vehicula et justo,<br></br> lorem pulvinar ornare aliquam
          scelerisque.<br></br> Aliquam metus diam condimentum hendrerit
          <br></br> nulla. Diam dolor arcu, nunc nibh.
        </Text>
        <Button className=" " variant="secondary">
          <div className="flex gap-5">
            <p>SHOP NOW</p>
            <Image
              src="/arrow-ios-right.svg"
              width={20}
              height={10}
              alt="Chair-image"
            />
          </div>
        </Button>
      </section>
      <hr className="pb-20"></hr>
      <section>
        <Text className="pb-5">CATEGORIES</Text>
        <div className="flex justify-between pb-10">
          <div className="flex gap-5">
            <h3>ALL</h3>
            <h3>CLOTHING</h3>
            <h3>FURNITURE</h3>
            <h3>TECH</h3>
          </div>
          <div>
            <input
              type="search"
              id="search-input"
              name="q"
              placeholder="Search..."
              className="border px-20 py-1"
            ></input>
          </div>
        </div>
        <div className="flex flex-wrap gap-6 justify-between pb-10">
          <ItemCard image="/Rectangle 2.png" label="shoes" price="50" />
          <ItemCard image="/Rectangle 2.png" label="shoes" price="50" />
          <ItemCard image="/Rectangle 2.png" label="shoes" price="50" />
          <ItemCard image="/Rectangle 2.png" label="shoes" price="50" />
          <ItemCard image="/Rectangle 2.png" label="shoes" price="50" />
          <ItemCard image="/Rectangle 2.png" label="shoes" price="50" />
          <ItemCard image="/Rectangle 2.png" label="shoes" price="50" />
          <ItemCard image="/Rectangle 2.png" label="shoes" price="50" />
          <ItemCard image="/Rectangle 2.png" label="shoes" price="50" />
          <ItemCard image="/Rectangle 2.png" label="shoes" price="50" />
          <ItemCard image="/Rectangle 2.png" label="shoes" price="50" />
          <ItemCard image="/Rectangle 2.png" label="shoes" price="50" />
        </div>
        <div className="flex items-center justify-center pb-20">
          <Button className="" variant="secondary">
            <div className="flex gap-5">
              <p>LOAD MORE</p>
              <Image
                src="/arrow-ios-right.svg"
                width={20}
                height={10}
                alt="Chair-image"
              />
            </div>
          </Button>
        </div>
        <hr className="pb-10"></hr>
      </section>
      <section className="pb-20">
        <Text className="pb-10">CONTACT</Text>
        <div className="flex justify-between">
          <div>
            <div className="flex gap-5 pb-5">
              <Image src="/search.png" width={24} height={24} alt="Search" />
              <p>+2347 088 45 2345</p>
            </div>
            <div className="flex gap-5 pb-5">
              <Image src="/search.png" width={24} height={24} alt="Search" />
              <p>+2347 088 45 2345</p>
            </div>
            <div className="flex gap-5 pb-10">
              <Image src="/search.png" width={24} height={24} alt="Search" />
              <p>+2347 088 45 2345</p>
            </div>
            <div className="flex gap-5">
              <Image src="/search.png" width={24} height={24} alt="Search" />
              <Image src="/search.png" width={24} height={24} alt="Search" />
              <Image src="/search.png" width={24} height={24} alt="Search" />
              <Image src="/search.png" width={24} height={24} alt="Search" />
            </div>
          </div>

          <div>
            <Text className="pb-2">SUBSCRIBE TO OUR NEWSLETTER</Text>
            <p className="pb-2">
              Lorem ipsum dolor sit amet, consectetur <br></br> adipiscing elit.
              Sit mattis vehicula et{" "}
            </p>
            <div className="flex flex-col gap-5">
              <input
                type="email"
                id="search-input"
                name="q"
                placeholder="Search..."
                className="border pb-2 px-20 py-5 rounded-md"
              ></input>
              <Button
                className=" border pb-2 px-20 py-5 rounded-md"
                variant="primary"
              >
                SIGN UP
              </Button>
            </div>
          </div>
        </div>
      </section>
      <hr className="pb-10"></hr>
      <div className="flex justify-between pb-10">
        <h1>ABOUT US</h1>
        <h1>SHOP</h1>
        <h1>COLLECTION</h1>
        <h1>CONTACT</h1>
        <h1>FAQS</h1>
      </div>
      <hr></hr>
    </div>
  );
}
