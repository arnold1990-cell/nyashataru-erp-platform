import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "../App";

function renderApp(route = "/dashboard") {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[route]}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("QualiSure AI frontend", () => {
  it("renders dashboard routing and main verification workspace", () => {
    renderApp();
    expect(screen.getByRole("heading", { name: /make informed education decisions/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /university & programme/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /verify programme/i })).toBeInTheDocument();
  });

  it("shows validation on required dedicated institution form", async () => {
    const user = userEvent.setup();
    renderApp("/verify/institution");
    await user.click(screen.getByRole("button", { name: /verify institution/i }));
    expect(await screen.findByText(/institution name is required/i)).toBeInTheDocument();
  });

  it("submits programme verification and opens evidence drawer", async () => {
    const user = userEvent.setup();
    renderApp("/verify/programme");
    await user.selectOptions(screen.getAllByLabelText(/country/i)[0], "India");
    await user.type(screen.getByLabelText(/institution/i), "University of Example");
    await user.type(screen.getByLabelText(/^programme/i), "Bachelor of Computer Science");
    await user.selectOptions(screen.getByLabelText(/destination country/i), "South Africa");
    await user.selectOptions(screen.getByLabelText(/purpose/i), "Employment");
    await user.click(screen.getByRole("button", { name: /verify programme/i }));
    expect(await screen.findByText(/low risk/i, {}, { timeout: 2500 })).toBeInTheDocument();
    await user.click(screen.getAllByRole("button", { name: /view evidence/i })[0]);
    expect(await screen.findByRole("dialog", { name: /evidence sources/i })).toBeInTheDocument();
    expect(screen.getByText(/ai explanation/i)).toBeInTheDocument();
  });

  it("validates uploaded document types", async () => {
    const user = userEvent.setup();
    renderApp("/verify/qualification");
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File([new Uint8Array(11 * 1024 * 1024)], "large.pdf", { type: "application/pdf" });
    await user.upload(input, file);
    expect(await screen.findByText(/only pdf, png, jpg or jpeg/i)).toBeInTheDocument();
  });

  it("renders country detail profiles", async () => {
    renderApp("/countries/BW");
    expect(await screen.findByRole("heading", { name: /botswana/i })).toBeInTheDocument();
    expect(screen.getAllByText(/Botswana Qualifications Authority/i).length).toBeGreaterThan(0);
  });

  it("saves and displays a saved search", async () => {
    const user = userEvent.setup();
    renderApp("/saved-searches");
    await user.type(screen.getByPlaceholderText(/search name/i), "UK regulator check");
    await user.type(screen.getByPlaceholderText(/search query/i), "UK ENIC engineering");
    await user.click(screen.getByRole("button", { name: /save search/i }));
    await waitFor(() => expect(screen.getByText(/UK regulator check/i)).toBeInTheDocument());
  });
});
