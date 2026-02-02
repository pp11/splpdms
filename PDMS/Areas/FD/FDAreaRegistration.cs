using System.Web.Mvc;

namespace PDMS.Areas.FD
{
    public class FDAreaRegistration : AreaRegistration
    {
        public override string AreaName
        {
            get
            {
                return "FD";
            }
        }

        public override void RegisterArea(AreaRegistrationContext context)
        {
            context.MapRoute(
                "FD_default",
                "FD/{controller}/{action}/{id}",
                new { action = "Index", id = UrlParameter.Optional }
            );
        }
    }
}