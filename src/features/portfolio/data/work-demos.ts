import cfSiteChat from "@/assets/work/camofeed/site-chat.webp"
import cfSiteFeed from "@/assets/work/camofeed/site-feed.webp"
import cfSiteGame from "@/assets/work/camofeed/site-game.webp"
import cfSiteHome from "@/assets/work/camofeed/site-home.webp"
import cfSiteKey from "@/assets/work/camofeed/site-key.webp"
import cfSheet from "@/assets/work/camofeed/x-excel.webp"
import cfReview from "@/assets/work/camofeed/x-github.webp"
import cfFeed from "@/assets/work/camofeed/x-normal.webp"
import cfMail from "@/assets/work/camofeed/x-outlook.webp"
import cfChat from "@/assets/work/camofeed/x-slack.webp"
import tecBlogsPhone from "@/assets/work/chronicles/blogs-phone.webp"
import tecBlogs from "@/assets/work/chronicles/blogs.webp"
import tecHomePhone from "@/assets/work/chronicles/home-phone.webp"
import tecHome from "@/assets/work/chronicles/home.webp"
import tecIssuesPhone from "@/assets/work/chronicles/issues-phone.webp"
import tecIssues from "@/assets/work/chronicles/issues.webp"
import tecMenuPhone from "@/assets/work/chronicles/menu-phone.webp"
import dishaHeroPhone from "@/assets/work/disha/hero-phone.webp"
import dishaHero from "@/assets/work/disha/hero.webp"
import dishaHowItWorks from "@/assets/work/disha/how-it-works.webp"
import dishaScamsPhone from "@/assets/work/disha/scams-phone.webp"
import dishaScams from "@/assets/work/disha/scams.webp"
import dishaSignInPhone from "@/assets/work/disha/sign-in-phone.webp"
import dishaSignIn from "@/assets/work/disha/sign-in.webp"
import govatsAdminDashboard from "@/assets/work/govats/admin-dashboard.webp"
import govatsAdminDayByDay from "@/assets/work/govats/admin-day-by-day.webp"
import govatsAdminMealReport from "@/assets/work/govats/admin-meal-report.webp"
import govatsHome from "@/assets/work/govats/home.webp"
import govatsMealPass from "@/assets/work/govats/meal-pass.webp"
import govatsScanResult from "@/assets/work/govats/scan-result.webp"
import govatsScanner from "@/assets/work/govats/scanner.webp"
import hoActivities from "@/assets/work/high-octane/activities.webp"
import hoBookingPhone from "@/assets/work/high-octane/booking-phone.webp"
import hoBooking from "@/assets/work/high-octane/booking.webp"
import hoGiftCards from "@/assets/work/high-octane/gift-cards.webp"
import hoGiftPhone from "@/assets/work/high-octane/gift-phone.webp"
import hoHeroPhone from "@/assets/work/high-octane/hero-phone.webp"
import hoHero from "@/assets/work/high-octane/hero.webp"
import qkhReviewPhone from "@/assets/work/knowledge-hub/anonymised-phone.webp"
import qkhAnonymised from "@/assets/work/knowledge-hub/anonymised.webp"
import qkhChatPhone from "@/assets/work/knowledge-hub/chat-phone.webp"
import qkhHomePhone from "@/assets/work/knowledge-hub/home-phone.webp"
import qkhHome from "@/assets/work/knowledge-hub/home.webp"
import qkhJargons from "@/assets/work/knowledge-hub/jargons.webp"
import qkhMetadata from "@/assets/work/knowledge-hub/metadata.webp"
import qkhUploadPhone from "@/assets/work/knowledge-hub/upload-phone.webp"
import qkhUpload from "@/assets/work/knowledge-hub/upload.webp"
import prBookingPhone from "@/assets/work/prathamesh/booking-phone.webp"
import prBooking from "@/assets/work/prathamesh/booking.webp"
import prDatesPhone from "@/assets/work/prathamesh/dates-phone.webp"
import prDates from "@/assets/work/prathamesh/dates.webp"
import prSiteKhedPhone from "@/assets/work/prathamesh/site-khed-phone.webp"
import prSiteKhed from "@/assets/work/prathamesh/site-khed.webp"
import priyamAdminDashboard from "@/assets/work/priyam/admin-dashboard.webp"
import priyamAdminOrder from "@/assets/work/priyam/admin-order.webp"
import priyamAdminOrders from "@/assets/work/priyam/admin-orders.webp"
import priyamAdminPricing from "@/assets/work/priyam/admin-pricing.webp"
import priyamAdminUsers from "@/assets/work/priyam/admin-users.webp"
import priyamCart from "@/assets/work/priyam/cart.webp"
import priyamCheckout from "@/assets/work/priyam/checkout.webp"
import priyamProduct from "@/assets/work/priyam/product.webp"
import priyamProducts from "@/assets/work/priyam/products.webp"
import priyamSuccess from "@/assets/work/priyam/success.webp"

import type { DemoFrame, WorkDemo } from "../types/work"

function frame(
  id: string,
  caption: string,
  src: DemoFrame["src"],
  hotspots: [target: string, label: string, x: number, y: number][] = [],
  view?: DemoFrame["view"]
): DemoFrame {
  return {
    id,
    caption,
    src,
    hotspots: hotspots.map(([target, label, x, y]) => ({
      target,
      label,
      x,
      y,
    })),
    view,
  }
}

export const WORK_DEMOS = {
  // The eye at the right edge of each page is the real button of Camofeed.
  camofeed: {
    flows: [
      {
        device: "desktop",
        host: "x.com",
        frames: [
          frame("home", "X, as it is", cfFeed, [
            ["review", "Turn X into a code review", 98.9, 50],
          ]),
          frame("review", "Code review", cfReview, [
            ["chat", "Turn X into a team chat", 98.9, 50],
          ]),
          frame("chat", "Team chat", cfChat, [
            ["mail", "Turn X into an inbox", 98.9, 50],
          ]),
          frame("mail", "Email", cfMail, [
            ["sheet", "Turn X into a spreadsheet", 98.9, 50],
          ]),
          frame("sheet", "Spreadsheet", cfSheet, [
            ["home", "Go back to X", 98.9, 50],
          ]),
        ],
      },
      {
        device: "phone",
        frames: [
          frame("website", "Its website", cfSiteHome, [
            ["feed", "Scroll down", 91.5, 94],
          ]),
          frame("feed", "This is X", cfSiteFeed, [
            ["chat", "See X as a team chat", 60, 44.5],
          ]),
          frame("chat", "Team chat", cfSiteChat, [
            ["key", "See how to switch", 62, 30],
          ]),
          frame("key", "One key", cfSiteKey, [
            ["game", "Press the key", 78, 51],
          ]),
          frame("game", "The boss game", cfSiteGame),
        ],
      },
    ],
  },
  quantum: {
    flows: [
      {
        device: "desktop",
        host: "knowledgehub.quantumcs.com",
        frames: [
          frame(
            "ingest",
            "Upload",
            qkhUpload,
            [["ingest?step=metadata", "Continue to metadata", 57, 54]],
            { zoom: 1.16, align: "left" }
          ),
          frame(
            "ingest?step=metadata",
            "Metadata",
            qkhMetadata,
            [["ingest?step=jargon", "Continue to company jargon", 74, 84]],
            { zoom: 1.1, scroll: 0.55 }
          ),
          frame(
            "ingest?step=jargon",
            "Company jargon",
            qkhJargons,
            [["ingest?step=review", "Generate anonymised text", 75, 83.5]],
            { zoom: 1.1, scroll: 0.55 }
          ),
          frame(
            "ingest?step=review",
            "Human review",
            qkhAnonymised,
            [["home", "Go to Hub home", 93, 4]],
            { zoom: 1.08, align: "right" }
          ),
          frame(
            "home",
            "Hub home",
            qkhHome,
            [["ingest", "Ingest documents", 18.5, 56.7]],
            { zoom: 1.1 }
          ),
        ],
      },
      {
        device: "phone",
        frames: [
          frame("home", "Hub home", qkhHomePhone, [
            ["upload", "Ingest documents", 25, 60.5],
            ["answer", "Start chat", 25, 95.2],
          ]),
          frame("upload", "Upload", qkhUploadPhone, [
            ["review", "Continue to anonymised text", 84, 50.5],
          ]),
          frame("review", "Human review", qkhReviewPhone),
          frame("answer", "Cited answer", qkhChatPhone),
        ],
      },
    ],
  },
  govats: {
    flows: [
      {
        device: "desktop",
        host: "devotee-app-main.vercel.app",
        frames: [
          frame(
            "admin",
            "Dashboard",
            govatsAdminDashboard,
            [["admin/meal-report", "Open meal report", 5, 70.5]],
            { zoom: 1.12, align: "left" }
          ),
          frame(
            "admin/meal-report",
            "Meal report",
            govatsAdminMealReport,
            [["admin/day-by-day", "Open day-by-day report", 5, 66.5]],
            { zoom: 1.12, align: "left" }
          ),
          frame(
            "admin/day-by-day",
            "Day-by-day report",
            govatsAdminDayByDay,
            [["admin", "Return to dashboard", 5, 11]],
            { zoom: 1.12, align: "left" }
          ),
        ],
      },
      {
        device: "phone",
        frames: [
          frame("home", "Devotee home", govatsHome, [
            ["meal-pass", "Open meal pass", 20, 32],
          ]),
          frame("meal-pass", "Meal pass", govatsMealPass, [
            ["scanner", "Present the QR pass to the scanner", 50, 55],
          ]),
          frame("scanner", "Scanner", govatsScanner, [
            ["scan-result", "Scan the QR code in the frame", 50, 45],
          ]),
          frame(
            "scan-result",
            "Serve the meal",
            govatsScanResult,
            [["scanner", "Scan another pass", 42, 94]],
            { scroll: 0.4 }
          ),
        ],
      },
    ],
  },
  chronicles: {
    flows: [
      {
        device: "desktop",
        host: "www.theentrepreneurialchronicle.com",
        frames: [
          frame("home", "Cover carousel", tecHome, [
            ["magazines", "Browse magazines", 46, 6],
            ["blogs", "Read articles", 52, 6],
          ]),
          frame("magazines", "Issue archive", tecIssues, [
            ["blogs", "Read articles", 52, 6],
            ["home", "Back to home", 19, 6],
          ]),
          frame("blogs", "Articles", tecBlogs, [
            ["home", "Back to home", 19, 6],
          ]),
        ],
      },
      {
        device: "phone",
        frames: [
          frame("home", "Covers", tecHomePhone, [["menu", "Open menu", 92, 3]]),
          frame("menu", "Menu", tecMenuPhone, [
            ["magazines", "Browse magazines", 12, 14.5],
            ["blogs", "Read articles", 9, 19.5],
          ]),
          frame("magazines", "Issue archive", tecIssuesPhone, [
            ["menu", "Open menu", 92, 3],
          ]),
          frame("blogs", "Articles", tecBlogsPhone, [
            ["home", "Back to home", 20, 3],
          ]),
        ],
      },
    ],
  },
  resorts: {
    flows: [
      {
        device: "desktop",
        host: "prathameshresorts.vercel.app",
        frames: [
          frame("home", "Khed Shivapur", prSiteKhed, [
            ["stays", "Book a stay", 91, 5],
            ["stays", "Rooms and rates", 25, 5],
          ]),
          frame("stays", "Rooms and rates", prBooking, [
            ["dates", "Choose dates", 29, 38],
            ["home", "Back to home", 9, 5],
          ]),
          frame("dates", "Choose dates", prDates, [
            ["stays", "Close calendar", 47, 84],
          ]),
        ],
      },
      {
        device: "phone",
        frames: [
          frame("home", "Khed Shivapur", prSiteKhedPhone, [
            ["stays", "Book a stay", 64, 4],
          ]),
          frame("stays", "Rooms and rates", prBookingPhone, [
            ["dates", "Choose dates", 43, 48],
            ["home", "Back to home", 17, 4],
          ]),
          frame("dates", "Choose dates", prDatesPhone, [
            ["stays", "Close calendar", 81, 83],
          ]),
        ],
      },
    ],
  },
  disha: {
    flows: [
      {
        device: "desktop",
        host: "disha-preview.vercel.app",
        frames: [
          frame("home", "Home", dishaHero, [
            ["#why", "Learn more about Disha", 57, 49],
            ["sign-in", "Start a chat", 41, 49],
          ]),
          frame(
            "#why",
            "Scam example",
            dishaScams,
            [["#how", "See how Disha works", 27, 5]],
            { zoom: 1.1, align: "left" }
          ),
          frame(
            "#how",
            "How it works",
            dishaHowItWorks,
            [["sign-in", "Start a chat", 77, 5]],
            { zoom: 1.08 }
          ),
          frame("sign-in", "Sign-in", dishaSignIn, [
            ["home", "Return to Disha home", 7, 5],
          ]),
        ],
      },
      {
        device: "phone",
        frames: [
          frame("home", "Home", dishaHeroPhone, [
            ["scams", "Learn more about Disha", 73, 52],
            ["sign-in", "Start a chat", 29, 44],
          ]),
          frame("scams", "Scam example", dishaScamsPhone, [
            ["sign-in", "Start a chat", 50, 87],
          ]),
          frame("sign-in", "Sign-in", dishaSignInPhone),
        ],
      },
    ],
  },
  priyam: {
    flows: [
      {
        device: "desktop",
        host: "priyam.example",
        frames: [
          frame(
            "dashboard",
            "Dashboard",
            priyamAdminDashboard,
            [["orders", "Manage orders", 50, 66]],
            { zoom: 1.1, align: "left" }
          ),
          frame(
            "orders",
            "Orders",
            priyamAdminOrders,
            [["orders/detail", "View order details", 90, 43.5]],
            { zoom: 1.11, align: "right" }
          ),
          frame(
            "orders/detail",
            "Order detail",
            priyamAdminOrder,
            [["users", "Manage users", 30, 3.5]],
            { zoom: 1.1, align: "left" }
          ),
          frame(
            "users",
            "Users",
            priyamAdminUsers,
            [["users/pricing", "Open custom pricing", 85.5, 56]],
            { zoom: 1.1, align: "right" }
          ),
          frame(
            "users/pricing",
            "Custom pricing",
            priyamAdminPricing,
            [["dashboard", "Return to dashboard", 20, 3.5]],
            { zoom: 1.1, align: "left" }
          ),
        ],
      },
      {
        device: "phone",
        frames: [
          frame("products", "Catalogue", priyamProducts, [
            ["product", "View Epson thermal printer", 53, 34],
          ]),
          frame(
            "product",
            "Product",
            priyamProduct,
            [["cart", "Add to cart", 69, 94]],
            { scroll: 0.56 }
          ),
          frame(
            "cart",
            "Cart",
            priyamCart,
            [["checkout", "Continue to checkout", 50, 94]],
            { scroll: 0.56 }
          ),
          frame(
            "checkout",
            "Checkout",
            priyamCheckout,
            [["success", "Place the demo order", 50, 94]],
            { scroll: 0.56 }
          ),
          frame(
            "success",
            "Order placed",
            priyamSuccess,
            [["products", "Continue shopping", 50, 94]],
            { scroll: 0.56 }
          ),
        ],
      },
    ],
  },
  octane: {
    flows: [
      {
        device: "desktop",
        host: "highoctane.in",
        frames: [
          frame("home", "Home", hoHero, [
            ["activities", "Browse activities", 51, 4.8],
          ]),
          frame("activities", "Activities", hoActivities, [
            ["activities/go-karting", "Open go-karting", 17, 76],
          ]),
          frame(
            "activities/go-karting",
            "Go-kart booking",
            hoBooking,
            [["gift-cards", "Explore gift cards", 60.5, 3.6]],
            { zoom: 1.15, align: "right" }
          ),
          frame("gift-cards", "Gift passes", hoGiftCards, [
            ["home", "Return to High Octane home", 10, 5],
          ]),
        ],
      },
      {
        device: "phone",
        frames: [
          frame("home", "Home", hoHeroPhone, [
            ["booking", "Book now", 50, 65.5],
          ]),
          frame("booking", "Booking", hoBookingPhone, [
            ["gift-cards", "Explore gift passes from the menu", 89, 4.3],
          ]),
          frame("gift-cards", "Gift passes", hoGiftPhone, [
            ["home", "Return to High Octane home", 42, 5.5],
          ]),
        ],
      },
    ],
  },
} satisfies Record<string, WorkDemo>
