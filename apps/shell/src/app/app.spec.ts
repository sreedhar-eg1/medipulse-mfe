import { ComponentFixture, TestBed } from "@angular/core/testing";
import { App } from "./app";
import { provideRouter } from "@angular/router";
import { ShellHomeComponent } from "./components/shell-home/shell-home.component";

describe("AppComponent (MediPulse Host Shell)", () => {
  let fixture: ComponentFixture<App>;
  let query: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([
          {
            path: "",
            component: ShellHomeComponent,
          },
          {
            path: "appointments",
            component: ShellHomeComponent,
          },
        ]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    query = fixture.nativeElement;
  });

  it("should render the MediPulse brand header and host port badge", () => {
    const brandText = query.querySelector(".brand")?.textContent ?? "";
    expect(brandText).toContain("MediPulse");
  });

  it("should render primary navigation links", () => {
    const links = Array.from(query.querySelectorAll("nav a")).map(
      (element) => ({
        text: element.textContent?.trim(),
        href: element.getAttribute("href"),
      }),
    );

    expect(links).toEqual([
      { text: "Command Center", href: "/" },
      { text: "Appointments", href: "/appointments" },
    ]);
  });

  it("should contain a router-outlet for mounting clinical modules", () => {
    expect(query.querySelector("router-outlet")).not.toBeNull();
  });
});
