/* ************************************************************
   Server component wrapper for the TBM Header.

   Fetches the admin-managed navigation tree. The BOOK button is not
   driven by a nav item, so it keeps its own slot on the right of the
   bar.
************************************************************ */
import { getNavigation } from "@/server-actions/navigation";
import Header from "./Header";
/*
 * Our own timetable, unless an environment override says otherwise.
 *
 * This used to be BOOKING_URL, the studio's public Momence page.
 * /timetable now carries the same schedule and the same passes in
 * our own design, and hands off to Momence only at the checkout, so
 * the button that most people press sends them there instead.
 *
 * It stays a plain string rather than a Link because Header is a
 * client component that takes an href, and because the override has
 * to be able to be an external address. Header adds target="_blank"
 * only when the value starts with http, so an internal path like
 * this one opens in the same tab, which is what it should do.
 */
const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || "/timetable";

export default async function HeaderWrapper() {
    const navItems = await getNavigation();

    return <Header navItems={navItems} bookingUrl={bookingUrl} />;
}
