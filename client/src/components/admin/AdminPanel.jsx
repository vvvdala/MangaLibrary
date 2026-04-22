import { observer } from "mobx-react-lite";
import { Context } from "../../main";
import { useContext, useEffect, useState } from "react";
import SingleSelect from "../ui/SingleSelect";
import toast from "react-hot-toast";
import styles from "./AdminPanel.module.css";
import Layout from "../layout/Layout";

const statusClass = {
  pending: styles.statusPending,
  approved: styles.statusApproved,
  rejected: styles.statusRejected,
};

function AdminPanel() {
  const { store } = useContext(Context);
  const [entityFilter, setEntityFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const statuses = [
    { Name: "Pending", Value: "pending" },
    { Name: "Approved", Value: "approved" },
    { Name: "Rejected", Value: "rejected" },
  ];

  const entities = [
    { Name: "Manga", Value: "manga" },
    { Name: "Translator team", Value: "translator_team" },
  ];

  const changes = [
    ["Name", "name"],
    ["Description", "description"],
    ["Author ID", "authorId"],
    ["Genres", "genreIds"],
    ["Tags", "tagIds"],
    ["Type", "typeOfTitleId"],
    ["Release", "releaseStatusId"],
    ["Translation", "translationStatusId"],
  ];

  useEffect(() => {
    store.fetchRequests({ status: statusFilter, entityType: entityFilter });
  }, [store, statusFilter, entityFilter]);

  const handleApproveRequest = async (id) => {
    try {
      await store.approveRequest(id);
      toast.success("Request was approved.");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong.");
    }
  };

  const handleRejectRequest = async (id) => {
    try {
      await store.rejectRequest(id);
      toast.success("Request was rejected.");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong.");
    }
  };

  const formatValue = (val) => {
    if (Array.isArray(val)) return val.join(", ");
    if (val === null || val === undefined) return "-";
    return val;
  };

  return (
    <Layout>
      <div className={styles.page}>
        <h1 className={styles.title}>Admin Panel</h1>

        <div className={styles.filters}>
          <SingleSelect
            values={statuses}
            selectedValue={statusFilter}
            setSelectedValue={setStatusFilter}
          />
          <SingleSelect
            values={entities}
            selectedValue={entityFilter}
            setSelectedValue={setEntityFilter}
          />
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>User</th>
                <th>Entity</th>
                <th>Data</th>
                <th>Status</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {store.requests.length === 0 && (
                <tr>
                  <td colSpan={6} className={styles.empty}>
                    No requests found
                  </td>
                </tr>
              )}
              {store.requests.map((request) => (
                <tr key={request.Id}>
                  <td>{request.user?.name || "-"}</td>
                  <td>{request.Entity_Type || "-"}</td>
                  <td>
                    {request.Changes && (
                      <div className={styles.changes}>
                        {changes
                          .filter(([, key]) => request.Changes[key] != null)
                          .map(([label, key]) => (
                            <div key={key} className={styles.changeRow}>
                              <span className={styles.changeKey}>{label}:</span>
                              <span className={styles.changeVal}>
                                {formatValue(request.Changes[key])}
                              </span>
                            </div>
                          ))}
                      </div>
                    )}
                  </td>
                  <td>
                    <span
                      className={`${styles.status} ${statusClass[request.Status] || ""}`}
                    >
                      {request.Status || "-"}
                    </span>
                  </td>
                  <td>
                    {request.Created_At
                      ? new Date(request.Created_At).toLocaleString()
                      : "-"}
                  </td>
                  <td>
                    {request.Status === "pending" && (
                      <div className={styles.actions}>
                        <button
                          className={styles.btnApprove}
                          onClick={() => handleApproveRequest(request.Id)}
                        >
                          Approve
                        </button>
                        <button
                          className={styles.btnReject}
                          onClick={() => handleRejectRequest(request.Id)}
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}

const ObservedAdminPanel = observer(AdminPanel);
export default ObservedAdminPanel;
