import {
    UnstyledButton,
    UnstyledButtonProps,
    Group,
    Avatar,
    Text,
  } from '@mantine/core';
  import classes from './storyPostBy.module.css';
  import { IconChevronRight } from '@tabler/icons-react';
  
  
  
  interface UserButtonProps extends UnstyledButtonProps {
    date: string;
    icon?: React.ReactNode;
  }
  
  export function StoryPostBy({ date, ...others }: UserButtonProps) {
  
    return (
      <UnstyledButton className={classes.user} {...others}>
        <Group>
          <Avatar src={"https://s3g2u3k4.rocketcdn.me/wp-content/uploads/sites/4/2022/09/bamboo.jpg"} radius="xl" />
  
          <div style={{ flex: 1 }}>
            <Text size="sm" fw={500}>
              Mutenga Bamboo
            </Text>
  
            <Text c="dimmed" size="xs">
              Posted on {date}
            </Text>
          </div>
  
        </Group>
      </UnstyledButton>
    );
  }