import AdminShell from "@/components/AdminShell";
import ProductForm from "@/components/ProductForm";
export default function NewProduct() {
  return (
    <AdminShell>
      <h2 className="text-xl font-black mb-8">ADD NEW PRODUCT</h2>
      <ProductForm />
    </AdminShell>
  );
}
