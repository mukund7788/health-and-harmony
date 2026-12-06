import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCatalog } from "@/components/ProductCatalog";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";
import HomePage from "@/app/page";
import ProgramsPage from "@/app/programs/page";
import PrognoPage from "@/app/progno/page";
import SecondOpinionsPage from "@/app/second-opinions/page";
import { PROGRAMS } from "@/data/programs";
import { PRODUCTS } from "@/data/products";

describe("Health & Harmony + Progno UI Unit Tests", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("Navbar renders all navigation links and toggles mobile menu", () => {
    render(<Navbar />);

    expect(screen.getByText("Health & Harmony")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Programs" })).toHaveAttribute("href", "/programs");
    expect(screen.getByRole("link", { name: "Products" })).toHaveAttribute("href", "/products");
    expect(screen.getByRole("link", { name: "Progno" })).toHaveAttribute("href", "/progno");
    expect(screen.getByRole("link", { name: "Second Opinions" })).toHaveAttribute("href", "/second-opinions");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");

    const toggleBtn = screen.getByRole("button", { name: /open navigation menu/i });
    expect(toggleBtn).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Mobile Navigation" })).toBeInTheDocument();
  });

  it("Footer renders company structure, contact info, and medical disclaimer", () => {
    render(<Footer />);
    expect(screen.getAllByText(/Health & Harmony \(HnH\)/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Child brand: Progno Custom Meal Facility/i)).toBeInTheDocument();
    expect(screen.getByText(/\+91 81417 10180/)).toBeInTheDocument();
    expect(screen.getByText(/care@\[FINAL DOMAIN\]/i)).toBeInTheDocument();
    expect(screen.getByText(/@hnh_wellness/i)).toBeInTheDocument();
    expect(screen.getByText(/not a substitute for emergency medical care/i)).toBeInTheDocument();
  });

  it("HomePage renders hero, conditions, interactive Path Finder, Healing Horizons, and Daily Audit preview", async () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Doctor-Led Diet Programs & Custom Meal Delivery for Diabetes, PCOS & Weight Loss/i
    );
    expect(screen.getByRole("heading", { name: /Conditions we manage/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Meet your doctor/i })).toBeInTheDocument();
    expect(
      await screen.findByRole("tab", { name: /Enlistment/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Delivery/i })).toBeInTheDocument();

    // Test interactive Path Finder
    const detoxGoalBtn = screen.getByRole("button", { name: "7-Day Detox" });
    fireEvent.click(detoxGoalBtn);
    expect(detoxGoalBtn).toHaveAttribute("aria-pressed", "true");
    expect(
      await screen.findByRole("heading", { name: "7 Days Detox" })
    ).toBeInTheDocument();

    // Test interactive Daily Audit Dashboard tabs
    const growthTab = screen.getByRole("tab", { name: /Growth Dashboard/i });
    fireEvent.click(growthTab);
    expect(growthTab).toHaveAttribute("aria-selected", "true");

    // Test interactive Healing Horizons tab switching
    const deliveryTab = screen.getByRole("tab", { name: /Delivery/i });
    fireEvent.click(deliveryTab);
    expect(deliveryTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/Phase 06 of 06/i)).toBeInTheDocument();
  });

  it("ProgramsPage renders all 7 programs without source PDF typos", () => {
    const { container } = render(<ProgramsPage />);
    expect(PROGRAMS).toHaveLength(7);
    for (const prog of PROGRAMS) {
      expect(screen.getByRole("heading", { name: prog.name })).toBeInTheDocument();
    }
    expect(container.textContent).not.toMatch(/Vitalality/i);
    expect(container.textContent).not.toMatch(/Second Opinios/i);
  });

  it("ProductCatalog filters products by category accurately", () => {
    render(<ProductCatalog />);
    expect(screen.getAllByRole("article")).toHaveLength(PRODUCTS.length);

    const detoxBtn = screen.getByRole("button", { name: "Detox & Hampers" });
    fireEvent.click(detoxBtn);
    expect(detoxBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByText("7-Day Metabolic Detox Hamper")).toBeInTheDocument();

    const allBtn = screen.getByRole("button", { name: "All" });
    fireEvent.click(allBtn);
    expect(screen.getAllByRole("article")).toHaveLength(PRODUCTS.length);
  });

  it("FaqAccordion toggles questions open and closed", () => {
    render(<FaqAccordion />);
    const firstBtn = screen.getByRole("button", {
      name: /How does the daily Google Sheet audit work\?/i,
    });
    expect(firstBtn).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(firstBtn);
    expect(firstBtn).toHaveAttribute("aria-expanded", "false");

    const secondBtn = screen.getByRole("button", {
      name: /What is the cost of a doctor-supervised diet plan/i,
    });
    fireEvent.click(secondBtn);
    expect(secondBtn).toHaveAttribute("aria-expanded", "true");
  });

  it("ContactForm validates required fields and builds WhatsApp URL on submit", () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<ContactForm />);

    // Submit empty -> validation error
    fireEvent.click(screen.getByRole("button", { name: /Continue on WhatsApp/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      /Please enter your full name and phone or WhatsApp number/i
    );
    expect(openSpy).not.toHaveBeenCalled();

    // Fill required fields -> opens WhatsApp URL
    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Rohan Mehta" },
    });
    fireEvent.change(screen.getByLabelText(/Phone or WhatsApp/i), {
      target: { value: "+91 98765 43210" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Continue on WhatsApp/i }));

    expect(screen.getByRole("status")).toHaveTextContent(/Your inquiry is ready/i);
    expect(openSpy).toHaveBeenCalledTimes(1);
    const calledUrl = openSpy.mock.calls[0][0] as string;
    expect(calledUrl).toContain("https://wa.me/918141710180?text=");
    expect(calledUrl).toContain("Rohan%20Mehta");

    // Click Email instead -> opens Gmail compose & shows fallback links
    fireEvent.click(screen.getByRole("button", { name: /Email instead/i }));
    expect(screen.getByText(/Copied Hnh\.nutrition1@gmail\.com/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Open in Gmail/i })).toHaveAttribute(
      "href",
      expect.stringContaining("mail.google.com")
    );
  });

  it("PrognoPage and SecondOpinionsPage render key content", () => {
    const { unmount } = render(<PrognoPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Healthy diet meal delivery in \[CITY\], synced to your doctor's chart/i
    );
    expect(screen.getByText(/Uncompromised food hygiene/i)).toBeInTheDocument();
    unmount();

    render(<SecondOpinionsPage />);
    expect(screen.getByText("Allopathy")).toBeInTheDocument();
    expect(screen.getByText("Ayurveda")).toBeInTheDocument();
    expect(screen.getByText("Homeopathy")).toBeInTheDocument();
    expect(screen.getByText("Dental")).toBeInTheDocument();
  });
});
