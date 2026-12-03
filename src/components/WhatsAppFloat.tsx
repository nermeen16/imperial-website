import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(`أهلًا ${site.name}، عايزة أستفسر عن منتجاتكم`)}
      target="_blank"
      rel="noreferrer"
      aria-label="تواصل واتساب"
      className="fixed bottom-5 left-5 z-50 hidden xl:h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition hover:scale-105"
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
