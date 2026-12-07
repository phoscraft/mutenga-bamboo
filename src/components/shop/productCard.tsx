import { Card, Image, Text, Group, Badge, Center, Button } from '@mantine/core';
import classes from './productCard.module.css';


import { Product } from 'src/types/general';





function buyProduct(link:string){

    window.location.href = link

}




function ProductIframe({link}: {link:string}){

    return (
        // <iframe 
        // src={link} title="YouTube video player"  
        // allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>




        <iframe className="object-cover object-center w-full h-full block" 
        width="560" height="315"  
        // width="100%" height="600rem" 
        src={link} title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
 
    )

}




export function ProductCard(props: Product) {

  return (
    <Card withBorder radius="md" className={classes.card}>
      <Card.Section className={classes.imageSection}>
        {props.image ? <Image src={props.image} h={180} alt="Tesla Model S" /> : <ProductIframe link={props.iframe} />}
    
      </Card.Section>

      <Group justify="space-between" mt="md">
        <div>
          <Text fw={500}>{props.name}</Text>
          {/* <Text fz="xs" c="dimmed">
            Free recharge at any station
          </Text> */}
        </div>
        {/* <Badge variant="outline">25% off</Badge> */}
      </Group>

      <Card.Section className={classes.section}>
        <Group gap={30}>
          <div>
            <Text fz="xl" fw={700} lh={1}>
              {props.price}
            </Text>
            <Text fz="sm" c="dimmed" fw={500} lh={1} mt={3}>
              
            </Text>
          </div>

          <Button className="lg:mt-2 absolute right-4 lg:ml-3 xl:mt-0 mt-3 inline-flex text-white bg-green-500 border-0 py-2 px-6 focus:outline-hidden hover:bg-green-600 rounded-sm" radius="lg" onClick={()=> { buyProduct(props.link) }}>
             Buy Now
          </Button>
        </Group>
      </Card.Section>
    </Card>
  );
}
