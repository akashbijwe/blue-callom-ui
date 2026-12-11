import PortalTabs from "@/components/PortalTabs";
import MessagesList from "@/components/MessagesList";

export default function Messages() {
  return (
    <>
      <section className="glass card">
        <h2 className="card-title">My AgenticBlue Portal | Messages</h2>
        <PortalTabs />
        <div className="glass-inner notice">
          <b>Your status is New Comer.</b><br />
          Maybe you just select an Agent or AI Asset from the library and get a feel for the Agent or AI Asset in GPTBlue.<br />
          Whenever you execute an Agent or AI Asset, coins will be deducted from your account.<br />
          To start with you received free coins to experience the new AI Asset Economy.
        </div>
      </section>
      <MessagesList />
      <section className="glass card">
        <h2 className="card-title">My Connections</h2>
        <div className="empty">No Records Found</div>
      </section>
    </>
  );
}
