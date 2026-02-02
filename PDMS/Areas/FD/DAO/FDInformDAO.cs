using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class FDInformDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from p in db.ProjectApprovalMsts
                            join v in db.VW_ProductProposal on p.ProjectNo equals v.ProjectNo
                            join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                            where //!(from x in db.FDInformProjectItemMsts select x.ProjectNo).Contains(p.ProjectNo)
                                  //&&
                                 r.EmployeeID == empId && p.ApprovalStatus == "Approved"
                            //orderby p.ProjectNo descending
                            select new
                            {
                                p.ProjectNo,
                                v.GenericStrength,
                                v.DosageName,
                                v.ProposalDate,
                                v.Department
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public object GetPDInformList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from p in db.FDInformProjectItemMsts
                            join pd in db.FDInformProjectItemDtls on p.InformProjectItemMstID equals pd.InformProjectItemMstID
                            join vp in db.VW_ProductProposal on p.ProjectNo equals vp.ProjectNo
                            join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                            //join vr in db.VW_RequisitionDetails on new { p.ProjectNo, pd.ItemTypeCode } equals new { vr.ProjectNo, vr.ItemTypeCode } into reqGrp
                            // join vr in db.VW_RequisitionDetails on   p.ProjectNo equals  vr.ProjectNo into reqGrp
                            //from vr in reqGrp.DefaultIfEmpty()
                            where
                                //    !(from t in db.VW_RequisitionDetails select t.ProjectNo).Contains(p.ProjectNo)
                                //&&
                                r.EmployeeID == empId
                            //orderby p.ProjectNo descending
                            select new
                            {
                                p.ProjectNo,
                                p.InformProjectItemMstID,
                                p.Remarks,
                                //pd.ItemTypeCode,
                                vp.GenericStrength,
                                vp.DosageName,
                                vp.ProposalDate,
                                vp.Department
                                //vr.RequisitionNo
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public object GetPDDetailsList(int mstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dtlList = (from t in db.FDInformProjectItemDtls
                               join u in db.ItemTypeInfoes on t.ItemTypeCode equals u.ItemTypeCode
                               where t.InformProjectItemMstID == mstId
                               select new
                               {
                                   t.InformProItemDtlID,
                                   t.InformProjectItemMstID,
                                   t.ItemTypeCode,
                                   u.ItemTypeName,
                                   t.Availablity,
                                   t.Comments,
                                   t.ItemName
                               }).ToList();

                return dtlList;
            }
        }

        public bool SaveFDInform(FDInformProjectItemMst mst, List<FDInformProjectItemDtl> dtls, string formName, string deptName)
        {
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.InformProjectItemMstID == 0)
                    {
                        mst.InformedBy = userId.ToString();
                        mst.InformedDate = DateTime.Today;
                        db.FDInformProjectItemMsts.Add(mst);
                        db.SaveChanges();

                        var enteredBy = userId.ToString();
                        DateTime enteredate = DateTime.Now;

                        //NotifyMail();

                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, enteredate, enteredate, "Complete", enteredBy, mst.InformProjectItemMstID);
                    }
                    else
                    {
                        IUMode = "U";

                        var cols = db.FDInformProjectItemMsts.Where(w => w.InformProjectItemMstID == mst.InformProjectItemMstID);
                        foreach (var item in cols)
                        {
                            item.Remarks = mst.Remarks;
                        }

                        db.SaveChanges();
                    }

                    MaxID = mst.InformProjectItemMstID.ToString();
                    MaxCode = mst.InformProjectItemMstID.ToString();

                    _adt.InsertAudit("frmFDInform", "FDInformProjectItemMst", IUMode, mst.ProjectNo, mst.InformProjectItemMstID);
                }
                catch (Exception ex)
                {
                    if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                    {
                        IUMode = "Unique";
                        return false;
                    }
                }
                try
                {
                    var del = (from y in db.FDInformProjectItemDtls
                               where y.InformProjectItemMstID == mst.InformProjectItemMstID
                               select y).ToList();

                    if (del.Count > 0)
                    {
                        db.FDInformProjectItemDtls.RemoveRange(del);
                        db.SaveChanges();
                    }
                    if (dtls != null)
                    {
                        foreach (var fdDtl in dtls)
                        {
                            fdDtl.InformProjectItemMstID = mst.InformProjectItemMstID;
                            db.FDInformProjectItemDtls.Add(fdDtl);
                            db.SaveChanges();
                        }
                    }
                    else
                    {
                        return false;
                    }
                }
                catch (Exception ex)
                {
                    return false;
                }
            }

            return true;
        }

        public object IsRequisitionExist(string ProjectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var emList = (from vr in db.VW_RequisitionDetails
                              where vr.ProjectNo == ProjectNo
                              select new
                              {
                                  vr.RequisitionNo
                              }).ToList();

                return emList;
            }
        }
    }
}