import React from 'react';

const MainContent = () => {
  return (
    <div className="main-content">
      {/* Header Info */}
      <div className="d-flex align-items-center mb-4">
        <div className="avatar-placeholder"></div> {/* Chỗ để ảnh */}
        <h2>ATran Bao Long</h2>
      </div>

      <h3 className="text-center mb-4">Thông tin</h3>

      {/* Form nhập liệu */}
      <form className="form-grid">
        <div>
          <label className="fw-bold">Tên*</label>
          <input type="text" className="form-input" defaultValue="ATran Bao Long" />
        </div>
        <div>
          <label className="fw-bold">Ngày sinh</label>
          <input type="date" className="form-input" defaultValue="2005-12-12" />
        </div>
        
        <div>
           <label className="fw-bold">Giới tính</label>
           <select className="form-input">
               <option>Nam</option>
               <option>Nữ</option>
           </select>
        </div>
        <div>
           <label className="fw-bold">Số điện thoại</label>
           <input type="text" className="form-input" defaultValue="0934342644" />
        </div>

        <div>
          <label className="fw-bold">Email</label>
          <input type="email" className="form-input" placeholder="Điền thông tin tại đây" />
        </div>
        <div>
          <label className="fw-bold">Địa chỉ</label>
          <input type="text" className="form-input" placeholder="Điền thông tin tại đây" />
        </div>

        <div>
          <label className="fw-bold">Quốc tịch</label>
          <input type="text" className="form-input" defaultValue="Việt Nam" />
        </div>
        <div>
          <label className="fw-bold">Dân tộc</label>
          <input type="text" className="form-input" defaultValue="Kinh" />
        </div>
        
        <div className="full-width">
          <label className="fw-bold">Công việc</label>
          <input type="text" className="form-input" placeholder="Điền thông tin tại đây" />
        </div>

        <div className="full-width">
          <label className="fw-bold">Giới thiệu thêm</label>
          <textarea className="form-input text-area" placeholder="Điền thông tin tại đây"></textarea>
        </div>
      </form>

      {/* Action Footer */}
      <div className="footer-actions">
          <div className="text-warning" style={{cursor:'pointer'}}>★ Yêu thích</div>
          <div className="text-success" style={{cursor:'pointer'}}>✎ Sửa thông tin</div>
          <div className="text-danger" style={{cursor:'pointer'}}>✖ Xoá bỏ khỏi danh sách</div>
      </div>
    </div>
  );
};

export default MainContent;