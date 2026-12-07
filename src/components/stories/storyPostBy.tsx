interface UserButtonProps {
  date: string;
}

export function StoryPostBy({ date }: UserButtonProps) {
  return (
    <div className="flex items-center gap-4">
      <img
        src="https://s3g2u3k4.rocketcdn.me/wp-content/uploads/sites/4/2022/09/bamboo.jpg"
        alt=""
        className="h-12 w-12 rounded-full object-cover ring-2 ring-green-100"
      />
      <div>
        <p className="text-sm font-semibold text-gray-900">Mutenga Bamboo</p>
        <p className="text-sm text-gray-500">Posted on {date}</p>
      </div>
    </div>
  );
}
