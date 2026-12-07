import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CreateProjectDialog } from "./create-project-dialog";
import { resetMockDb, setMockLatency } from "@/lib/mock-api";
import { useAppStore } from "@/store/app-store";

function setup() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  let closed = false;
  render(
    <QueryClientProvider client={qc}>
      <CreateProjectDialog open onClose={() => (closed = true)} />
    </QueryClientProvider>,
  );
  return { isClosed: () => closed };
}

beforeEach(() => {
  setMockLatency(0);
  resetMockDb();
});

describe("CreateProjectDialog", () => {
  it("shows validation messages for an empty form", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: "Create project" }));
    expect(await screen.findByText("Project name must be at least 3 characters.")).toBeInTheDocument();
    expect(screen.getByText("Select a blockchain network.")).toBeInTheDocument();
    expect(screen.getByLabelText("Project name")).toHaveAttribute("aria-invalid", "true");
  });

  it("shows the server error for a duplicate name", async () => {
    setup();
    await userEvent.type(screen.getByLabelText("Project name"), "NFT Marketplace");
    await userEvent.click(screen.getByText("Base"));
    await userEvent.click(screen.getByRole("button", { name: "Create project" }));
    expect(await screen.findByText(/already exists/)).toBeInTheDocument();
  });

  it("creates a project, selects it and closes", async () => {
    const { isClosed } = setup();
    await userEvent.type(screen.getByLabelText("Project name"), "Bridge Monitor");
    await userEvent.click(screen.getByText("Optimism"));
    await userEvent.click(screen.getByRole("button", { name: "Create project" }));
    await waitFor(() => expect(isClosed()).toBe(true));
    expect(useAppStore.getState().activeProjectId).toMatch(/^prj_/);
  });
});
