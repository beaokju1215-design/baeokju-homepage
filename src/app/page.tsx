import Image from "next/image";

const books = [
  {
    title: "오후의 지퍼들",
    category: "시집",
    publisher: "서정시학",
    year: "2012",
    image: "/images/book-오후의지퍼들.jpg",
  },
  {
    title: "The 빨강",
    category: "시집",
    publisher: "서정시학",
    year: "2017",
    image: "/images/book-the빨강.jpg",
  },
  {
    title: "리을리을",
    category: "시집",
    publisher: "서정시학",
    year: "2024",
    image: "/images/book-리을리을.jpg",
  },
  {
    title: "언어의 가면",
    category: "평론집",
    publisher: "지식과교양",
    year: "2022",
    image: "/images/book-언어의가면.jpg",
  },
  {
    title: "이형기 시 이미지와 표상공간",
    category: "연구서",
    publisher: "지식과교양",
    year: "2018",
    image: "/images/book-이형기시이미지와표상공간.jpg",
  },
];

const awards = [
  { year: "2026", label: "성파시조평론문학상" },
  { year: "2025", label: "『리을리을』 문학나눔 우수도서 선정" },
  { year: "2024", label: "애지비평문학상" },
  { year: "2022", label: "김민부 문학상" },
  { year: "2021", label: "두레문학상" },
  { year: "2018", label: "요산문학 창작지원금 수혜" },
];

const navItems = [
  { href: "#about", label: "소개" },
  { href: "#books", label: "저서" },
  { href: "#awards", label: "수상" },
  { href: "#contact", label: "연락처" },
];

export default function Home() {
  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur">
        <nav className="mx-auto max-w-5xl px-6 h-14 flex items-center justify-between">
          <a href="#home" className="font-serif-kr text-lg tracking-wide">
            배옥주
          </a>
          <ul className="flex gap-5 text-sm text-foreground/80">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-accent transition-colors">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section
          id="home"
          className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 pt-14 text-center"
        >
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden ring-1 ring-border shadow-sm">
            <Image
              src="/images/profile.png"
              alt="배옥주"
              fill
              sizes="192px"
              className="object-cover"
              priority
            />
          </div>
          <div className="space-y-3">
            <h1 className="font-serif-kr text-4xl sm:text-5xl font-semibold tracking-tight">
              배옥주
            </h1>
            <p className="text-muted text-base sm:text-lg">
              시인 · 문학평론가 · 부경대학교 연구교수
            </p>
            <p className="font-serif-kr text-lg sm:text-xl text-accent italic">
              &ldquo;언어의 가면 너머, 시와 비평으로 세상을 읽다&rdquo;
            </p>
          </div>
        </section>

        {/* About */}
        <section id="about" className="max-w-3xl mx-auto px-6 py-24 scroll-mt-14">
          <h2 className="font-serif-kr text-2xl sm:text-3xl font-semibold mb-10 text-center">
            소개
          </h2>
          <div className="grid sm:grid-cols-2 gap-8 text-sm sm:text-base">
            <div className="rounded-xl border border-border bg-card p-6">
              <p className="text-muted mb-1">학력</p>
              <p>부경대학교 문학박사</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <p className="text-muted mb-1">현직</p>
              <p>부경대학교 연구교수</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 sm:col-span-2">
              <p className="text-muted mb-3">등단</p>
              <ul className="space-y-1">
                <li>2008년 《서정시학》 등단</li>
                <li>2022년 《애지》 평론 등단</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Books */}
        <section id="books" className="max-w-5xl mx-auto px-6 py-24 scroll-mt-14">
          <h2 className="font-serif-kr text-2xl sm:text-3xl font-semibold mb-10 text-center">
            저서
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {books.map((book) => (
              <div key={book.title} className="flex flex-col items-center text-center gap-3">
                <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden ring-1 ring-border shadow-sm bg-card">
                  <Image
                    src={book.image}
                    alt={`${book.title} 표지`}
                    fill
                    sizes="(max-width: 640px) 45vw, 200px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs text-accent mb-1">{book.category}</p>
                  <p className="font-serif-kr text-sm leading-snug">{book.title}</p>
                  <p className="text-xs text-muted mt-1">
                    {book.publisher}, {book.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Awards */}
        <section id="awards" className="max-w-3xl mx-auto px-6 py-24 scroll-mt-14">
          <h2 className="font-serif-kr text-2xl sm:text-3xl font-semibold mb-10 text-center">
            수상 및 선정 이력
          </h2>
          <ol className="relative border-l border-border ml-2 space-y-8">
            {awards.map((award) => (
              <li key={award.year + award.label} className="ml-6">
                <span className="absolute -left-[5px] mt-1.5 w-2.5 h-2.5 rounded-full bg-accent" />
                <p className="text-sm text-accent font-medium">{award.year}</p>
                <p className="mt-0.5">{award.label}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Contact */}
        <section id="contact" className="max-w-3xl mx-auto px-6 py-24 scroll-mt-14 text-center">
          <h2 className="font-serif-kr text-2xl sm:text-3xl font-semibold mb-10">
            연락처
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:010-9898-8288"
              className="rounded-full border border-border px-6 py-3 text-sm hover:border-accent hover:text-accent transition-colors"
            >
              010-9898-8288
            </a>
            <a
              href="mailto:beaokju@hanmail.net"
              className="rounded-full border border-border px-6 py-3 text-sm hover:border-accent hover:text-accent transition-colors"
            >
              beaokju@hanmail.net
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-xs text-muted">
        © {new Date().getFullYear()} 배옥주. All rights reserved.
      </footer>
    </>
  );
}
