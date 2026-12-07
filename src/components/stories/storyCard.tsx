import { IconHeart } from '@tabler/icons-react';
import {
  Card,
  Image,
  Text,
  Group,
  Badge,
  Button,
  Title,
} from '@mantine/core';
import classes from './storyCard.module.css';
import Link from 'next/link';



interface BadgeCardProps {
  id: number;
  slug:string;
  image: string;
  title: string;
}

export function StoryCard({ id, slug, image, title }: BadgeCardProps) {

  let threeDots = title.length > 60 ? "..." : ""

  return (
    <Link href={`/stories/${slug}`}>
      <Card withBorder radius="md" p="md" className={classes.card}>
      <Card.Section>
        <Image src={image} alt={title} h={180} />
      </Card.Section>

      <Card.Section className={classes.section} mt="md">
        <Group justify="space-between">
          <Title order={4}>
            {title.substring(0, 60) + threeDots}
          </Title>
        </Group>
      </Card.Section>

      <Group mt="xs">
        <Button variant={"subtle"} className="w-full lg:mt-2 lg:ml-3 xl:mt-0 mt-3 text-green-500 border-0 py-2 px-6 focus:outline-hidden hover:text-green-600 rounded-sm" radius="lg">
          Read More...
        </Button>
        {/* <ActionIcon variant="default" radius="md" size={36}>
          <IconHeart size="1.1rem" className={classes.like} stroke={1.5} />
        </ActionIcon> */}
      </Group>
    </Card>
    
    </Link>
  );
}