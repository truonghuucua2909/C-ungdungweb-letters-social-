export const photo = (filename) =>
  import.meta.env.BASE_URL + encodeURIComponent(filename);

export const profileAvatar = photo("khôi3.jpg");

export const profileCover = photo("khôiminh.jpg");

export const galleryPhotos = [
  photo("khôiminh.jpg"),
  photo("khôi2.jpg"),
  photo("khôi3.jpg"),
  photo("minh hí.jpg"),
  photo("minh1.jpg"),
  photo("minh2.jpg"),
];

export const initialPosts = [
  {
    id: 1,
    author: "Trương Hữu Của",
    time: "08:30",
    content: "bộ đôi báo thủ ❤️",
    topic: "Kỷ niệm",
    likes: 4,
    image: photo("khôiminh.jpg"),
  },
  {
    id: 2,
    author: "Băng Băng",
    time: "09:15",
    content: "anh thơ nụ",
    topic: "Đời sống",
    likes: 7,
    image: photo("khôi2.jpg"),
  },
  {
    id: 3,
    author: "Quỳnh Mẫn",
    time: "10:00",
    content: "con trai cưng của mẹ.",
    topic: "Kỷ niệm",
    likes: 20,
    images: [
      photo("minh hí.jpg"),
      photo("khôi3.jpg"),
    ],
  },
  {
    id: 4,
    author: "Tâm  TRần",
    time: "11:20",
    content: "công tử dạo phố",
    topic: "Đời sống",
    likes: 15,
    image: photo("minh2.jpg"),
  },
];