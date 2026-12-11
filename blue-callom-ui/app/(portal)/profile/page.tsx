import PortalTabs from "@/components/PortalTabs";
import ProfileForm from "@/components/ProfileForm";

export default function Profile() {
  return (
    <>
      <section className="glass card">
        <h2 className="card-title">My AgenticBlue Portal | Profile</h2>
        <PortalTabs />
        <div className="balance"><span className="muted">Balance:</span><strong>CC 2,500</strong></div>
        <p className="muted" style={{ lineHeight: 1.7 }}>
          Your profile is not connected with any company.<br />
          If you want to connect with your company account, you need to provide company website.
        </p>
        <button className="btn btn-danger" style={{ marginTop: 16 }}>Delete Account</button>
      </section>
      <ProfileForm />
      <section className="glass card">
        <h2 className="card-title">My Connections</h2>
        <div className="empty">No Records Found</div>
      </section>
    </>
  );
}
